# Patterns

## Serverless API Route

*Serverless API Routes* are a primary pattern for secure file upload flows in a Next.js asset manager.

### Pattern Summary

- Use `app/api` routes in Next.js App Router for lightweight serverless functions.
- Keep the API route small and focused: authorization, validation, and pre-signed URL generation.
- Avoid long-running operations inside the route; delegate storage actions to AWS S3 using signed URLs or direct browser uploads.

### Security Considerations

- Never embed AWS secrets in frontend code.
- Validate request metadata server-side before issuing upload credentials.
- Use short-lived pre-signed URLs to minimize exposure.

### Recommended Flow

1. Client requests an upload token from `/api/uploads/token`.
2. Server verifies identity and returns a pre-signed URL.
3. Client uploads directly to S3 using the returned URL.
4. Server stores metadata or file references separately, if needed.
