// ========================================
// CLASSES PAGE LIKE/DISLIKE ENDPOINTS
// ========================================

/**
 * GET /classes?page=1&limit=6&search=yoga
 * Fetch paginated classes with search functionality
 * Response: {
 *   classes: [
 *     {
 *       _id: string,
 *       className: string,
 *       description: string,
 *       coverImage: string,
 *       price: number,
 *       capacity: number,
 *       trainerName: string,
 *       likes: number,
 *       dislikes: number,
 *       totalBookings: number
 *     }
 *   ],
 *   totalPages: number,
 *   totalClasses: number,
 *   currentPage: number
 * }
 */

/**
 * GET /classes/interactions?email=user@email.com
 * Get all user's like/dislike interactions for classes
 * Response: {
 *   "classId1": { type: 'like' },
 *   "classId2": { type: 'dislike' },
 *   "classId3": { type: 'like' }
 * }
 */

// ========================================
// CLASSES PAGE BACKEND LOGIC EXAMPLE
// ========================================

/**
 * Example Node.js/Express backend implementation:
 *
 * // POST /classes/:id/interaction
 * app.post('/classes/:id/interaction', async (req, res) => {
 *   try {
 *     const { id } = req.params;
 *     const { type, userEmail, userName } = req.body;
 *
 *     // Find existing interaction
 *     const existingInteraction = await ClassInteraction.findOne({
 *       classId: id,
 *       userEmail: userEmail
 *     });
 *
 *     const classDoc = await Class.findById(id);
 *
 *     if (existingInteraction) {
 *       const oldType = existingInteraction.type;
 *
 *       if (oldType === type) {
 *         // Toggle off - remove interaction
 *         await ClassInteraction.deleteOne({ _id: existingInteraction._id });
 *
 *         if (type === 'like') {
 *           classDoc.likes = Math.max(0, classDoc.likes - 1);
 *         } else {
 *           classDoc.dislikes = Math.max(0, classDoc.dislikes - 1);
 *         }
 *       } else {
 *         // Switch from like to dislike or vice versa
 *         existingInteraction.type = type;
 *         await existingInteraction.save();
 *
 *         if (oldType === 'like' && type === 'dislike') {
 *           classDoc.likes = Math.max(0, classDoc.likes - 1);
 *           classDoc.dislikes = classDoc.dislikes + 1;
 *         } else if (oldType === 'dislike' && type === 'like') {
 *           classDoc.dislikes = Math.max(0, classDoc.dislikes - 1);
 *           classDoc.likes = classDoc.likes + 1;
 *         }
 *       }
 *     } else {
 *       // New interaction
 *       await ClassInteraction.create({
 *         classId: id,
 *         userEmail,
 *         userName,
 *         type
 *       });
 *
 *       if (type === 'like') {
 *         classDoc.likes = classDoc.likes + 1;
 *       } else {
 *         classDoc.dislikes = classDoc.dislikes + 1;
 *       }
 *     }
 *
 *     await classDoc.save();
 *
 *     res.json({
 *       success: true,
 *       likes: classDoc.likes,
 *       dislikes: classDoc.dislikes
 *     });
 *   } catch (error) {
 *     res.status(500).json({ message: error.message });
 *   }
 * });
 */
