// server/src/routes/uploadRoutes.js
// Handles image uploads - saves to Next.js client/public/handdryer/ folder

const path = require('path');
const fs = require('fs');

module.exports = async function (fastify, options) {

  // Register multipart support
  await fastify.register(require('@fastify/multipart'), {
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB max
  });

  // POST /api/upload/image
  fastify.post('/image', async (request, reply) => {
    try {
      const data = await request.file();
      
      if (!data) {
        return reply.code(400).send({ error: 'No file uploaded' });
      }

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowedTypes.includes(data.mimetype)) {
        return reply.code(400).send({ error: 'Only image files allowed (jpg, png, webp, gif)' });
      }

      // Generate unique filename
      const ext = path.extname(data.filename) || '.webp';
      const filename = `product_${Date.now()}${ext}`;

      // Save to Next.js public/handdryer folder
      // Adjust this path to match your actual project structure
      const uploadDir = path.join(__dirname, '../../..', 'client', 'public', 'handdryer');
      
      // Create directory if it doesn't exist
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, filename);
      const buffer = await data.toBuffer();
      fs.writeFileSync(filePath, buffer);

      const imageUrl = `/handdryer/${filename}`;
      
      return reply.send({ 
        success: true, 
        url: imageUrl,
        filename: filename,
        message: 'Image uploaded successfully'
      });

    } catch (error) {
      fastify.log.error(error);
      return reply.code(500).send({ error: 'Upload failed: ' + error.message });
    }
  });
};