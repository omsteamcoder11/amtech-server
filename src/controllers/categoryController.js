const { Category } = require('../models/categoryModel');
const GenericProduct = require('../models/GenericProduct');
const { Op } = require('sequelize');

// Map of parent slug to product model
const getProductModel = (parentSlug) => {
  try {
    switch(parentSlug) {
      case 'hand-dryers':          return require('../models/HandDryerProducts');
      case 'urinal-sensors':       return require('../models/UrinalSensorProduct');
      case 'sensor-taps':          return require('../models/SensorTapProduct');
      case 'washroom-panels':      return require('../models/WashroomPanelProduct');
      case 'soap-dispensers':      return require('../models/SoapDispenserProduct');
      case 'sanitizer-dispensers': return require('../models/SanitizerDispenserProduct');
      default: return null;
    }
  } catch(e) { return null; }
};

// ─── GET all categories (nested tree) ────────────────────────────────────────
const getCategories = async (request, reply) => {
  try {
    const categories = await Category.findAll({
      where: { parentId: null },
      include: [{
        model: Category,
        as: 'subcategories',
        order: [['sortOrder', 'ASC']],
        required: false
      }],
      order: [['sortOrder', 'ASC']],
    });
    return reply.send(categories);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to fetch categories' });
  }
};

// ─── GET flat list ────────────────────────────────────────────────────────────
const getCategoriesFlat = async (request, reply) => {
  try {
    const categories = await Category.findAll({
      order: [['parentId', 'ASC NULLS FIRST'], ['sortOrder', 'ASC']],
    });
    return reply.send(categories);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to fetch categories' });
  }
};

// ─── CREATE a category ────────────────────────────────────────────────────────
const createCategory = async (request, reply) => {
  try {
    const { name, slug, title, description, image, parentId, sortOrder } = request.body;
    const generatedSlug = slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const existing = await Category.findOne({ where: { slug: generatedSlug } });
    if (existing) {
      return reply.code(400).send({ error: 'A category with this slug already exists' });
    }
    const minOrder = await Category.min('sortOrder', { where: { parentId: parentId || null } });
    const newSortOrder = sortOrder !== undefined ? sortOrder : (minOrder != null ? minOrder - 1 : 0);

    const newCategory = await Category.create({
      name,
      slug: generatedSlug,
      title: title || null,
      description: description || '',
      image: image || null,
      parentId: parentId || null,
      sortOrder: newSortOrder,
      isActive: true
    });
    return reply.code(201).send(newCategory);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to create category' });
  }
};

// ─── UPDATE a category ────────────────────────────────────────────────────────
const updateCategory = async (request, reply) => {
  try {
    const { id } = request.params;
    const { name, slug, title, description, image, parentId, isActive, sortOrder } = request.body;

    const category = await Category.findByPk(id);
    if (!category) return reply.code(404).send({ error: 'Category not found' });

    if (parentId && parseInt(parentId) === parseInt(id)) {
      return reply.code(400).send({ error: 'A category cannot be its own parent' });
    }

    const isMainCategory = !category.parentId;

    if (isMainCategory) {
      await category.update({
        name: name ?? category.name,
        slug: category.slug,
        title: title !== undefined ? (title || null) : category.title,
        description: description ?? category.description,
        image: image ?? category.image,
        isActive: isActive !== undefined ? isActive : category.isActive,
        sortOrder: sortOrder ?? category.sortOrder
      });
    } else {
      await category.update({
        name: category.name,
        slug: category.slug,
        title: title !== undefined ? (title || null) : category.title,
        description: description ?? category.description,
        image: image ?? category.image,
        isActive: isActive !== undefined ? isActive : category.isActive,
        sortOrder: sortOrder ?? category.sortOrder
      });
    }

    return reply.send(category);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to update category' });
  }
};

// ─── DELETE a category ────────────────────────────────────────────────────────
const deleteCategory = async (request, reply) => {
  try {
    const { id } = request.params;
    const category = await Category.findByPk(id);
    if (!category) return reply.code(404).send({ error: 'Category not found' });

    if (!category.parentId) {
      await Category.destroy({ where: { parentId: id } });
      await GenericProduct.destroy({ where: { categorySlug: category.slug } });
    }

    await category.destroy();
    return reply.send({ message: 'Category deleted successfully', id });
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to delete category' });
  }
};

// ─── REORDER categories ───────────────────────────────────────────────────────
const reorderCategories = async (request, reply) => {
  try {
    const { ids } = request.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return reply.code(400).send({ error: 'ids must be a non-empty array' });
    }
    await Promise.all(
      ids.map((id, index) =>
        Category.update({ sortOrder: index }, { where: { id } })
      )
    );
    return reply.send({ message: 'Reordered successfully' });
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to reorder categories' });
  }
};

// ─── GET only parent categories (parentId = null) ────────────────────────────
const getParentCategories = async (request, reply) => {
  try {
    const categories = await Category.findAll({
      where: { parentId: null },
      order: [['sortOrder', 'ASC']],
    });
    return reply.send(categories);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to fetch parent categories' });
  }
};

// ─── GET all subcategories (parentId IS NOT NULL) ────────────────────────────
const getSubcategories = async (request, reply) => {
  try {
    const subcategories = await Category.findAll({
      where: { parentId: { [Op.ne]: null } },
      order: [['parentId', 'ASC'], ['sortOrder', 'ASC']],
    });
    return reply.send(subcategories);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to fetch subcategories' });
  }
};

// ─── GET subcategories by parent ID ──────────────────────────────────────────
const getSubcategoriesByParent = async (request, reply) => {
  try {
    const { parentId } = request.params;
    const subcategories = await Category.findAll({
      where: { parentId: parseInt(parentId) },
      order: [['sortOrder', 'ASC']],
    });
    return reply.send(subcategories);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ error: 'Failed to fetch subcategories' });
  }
};

module.exports = {
  getCategories,
  getCategoriesFlat,
  createCategory,
  updateCategory,
  deleteCategory,
  reorderCategories,
  // ── NEW ──
  getParentCategories,
  getSubcategories,
  getSubcategoriesByParent
};