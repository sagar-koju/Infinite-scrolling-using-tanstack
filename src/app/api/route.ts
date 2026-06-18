const allPosts = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  title: `Post ${index + 1}`,
  content: `This is post ${index + 1}`,
  image: "/assets/pictures/image1.jpg",
}));

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const cursor = Number(searchParams.get("cursor") || 0);
  const limit = 5;

  const start = (cursor-1) * limit;
  const end = start + limit;

  const posts = allPosts.slice(start, end);

  const totalPages = Math.ceil(allPosts.length / limit);

  return Response.json({
    data: posts,
    nextCursor: cursor < totalPages ? cursor + 1 : undefined,
  });
  
}