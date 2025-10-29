# **App Name**: Lumyn AI

## Core Features:

- AI Image Generation: Generate influencer-style imagery using Stable Diffusion XL or compatible diffusion models.
- Style Presets Engine: Pre-built prompts for aesthetic themes (luxury lifestyle, modern fashion, beach elegance, urban chic).
- Image Enhancement: Integrate GFPGAN and Real-ESRGAN for facial and texture enhancement. This feature uses AI tools to refine the generated images.
- Firebase Authentication: Secure sign-in via Firebase Auth with 2FA.
- Firebase Storage: Host generated media using Firebase Storage with optional encryption.
- Firestore Integration: Store user profiles, generation history, and prompt parameters.
- Cloud Functions: Manage job queues for async image generation and enhancement.
- UI Stack: NextJS + TypeScript + Tailwind CSS for an elegant, responsive interface.
- AI Core: Gemini + Genkit for multi-modal input (text, image, code) and orchestration of AI logic.
- Uploads bucket: Create a user_uploads bucket for input images (face, outfit, environment).
- Generated Media Bucket: Create a generated_media bucket for output results (final images, previews).
- Firestore Collections: Define collections: /users/{uid}/uploads for tracking user inputs and metadata, /users/{uid}/jobs for generation tasks (model used, status, result URL).
- AI Model Connection: Use a Genkit AI connector or direct API call to a diffusion model (Stable Diffusion, SDXL, or custom endpoint).
- Enhancement Stage: Call GFPGAN and Real-ESRGAN post-processors (hosted locally or via API).
- Security: Use Firebase Auth to ensure all operations are user-scoped. Apply signed URLs for temporary access to generated content.
- Preview Mode: Integrate a “Preview Mode” before final save.
- Notifications: Use Firebase Cloud Messaging (FCM) to notify when generation completes.

## Style Guidelines:

- Playfair Display for headlines (luxury tone), PT Sans for readability.
- Minimalist grid-based interface emphasizing visuals.
- Muted neutrals with gold or pastel accents to suggest sophistication.
- Line icons for clarity and consistency.
- Subtle transitions and hover effects for premium feel.