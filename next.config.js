/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: "https://tchtlwsgnswvenmjivsd.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjaHRsd3NnbnN3dmVubWppdnNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1ODY2MTksImV4cCI6MjA4OTE2MjYxOX0.w12yjvix_XjIJL6ZEkvT2zFJrohST0uN0Tm7nxyQmqM",
  },
};

module.exports = nextConfig;
