"use client"
import { useInfiniteQuery } from '@tanstack/react-query'
import Image from 'next/image'
import React, { useEffect } from 'react'

type Post = {
    id: number,
    title: string,
    content: string,
    image: string
}

const InfinitePage = () => {

    const { data, isLoading, fetchNextPage, hasNextPage } = useInfiniteQuery({
      queryKey: ['infinite-data'],
      queryFn: async ({ pageParam = 1 }) => {
        const res = await fetch(`/api?cursor=${pageParam}`)
        return res.json();
      },
      initialPageParam: 1,
      getNextPageParam: (lastPage, allPages) => {
        return lastPage.nextCursor
      }
    });

    const handleScroll = () => {
        const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight;
        if (bottom && hasNextPage) {
          fetchNextPage();
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [hasNextPage, fetchNextPage]);

  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-4 bg-white text-black p-4">
          <h1 className="text-2xl font-bold">Infinite Scroll</h1>
          {data?.pages.map((page, index) => (
            <React.Fragment key={index}>
              {page.data.map((post: Post) => (
                <div key={post.id} className="border border-slate-300 p-4 rounded bg-slate-100 flex flex-col items-center">
                  <h2 className="text-lg text-slate-900 font-semibold">{post.title}</h2>
                  <p className="text-gray-600 text-sm">{post.content}</p>
                  <Image src={post.image} alt={post.title} width={500} height={300} />
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  )
}

export default InfinitePage
