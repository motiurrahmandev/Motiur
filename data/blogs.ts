export type BlogBlock = {
  type: "paragraph" | "heading" | "code" | "list" | "note";
  text?: string;
  level?: 2 | 3;
  language?: string;
  items?: string[];
};

export type Blog = {
  id: number;
  slug: string;
  title: string;
  image: string;
  description: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  tags: string[];
  content: BlogBlock[];
};

export const blogs: Blog[] = [
  // 1. Redux Toolkit
  {
    id: 1,
    slug: "redux-toolkit-for-beginners",
    title: "Redux Toolkit for Beginners",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    description:
      "Learn how to set up Redux Toolkit, create slices, configure a store, and manage global state in React.",
    category: "React",
    readingTime: "8 min read",
    publishedAt: "2026-10-18",
    tags: ["React", "Redux Toolkit", "State Management"],
    content: [
      {
        type: "paragraph",
        text: "Redux Toolkit is the recommended way to write Redux logic. It helps you manage shared application state without writing too much boilerplate code.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. When Should You Use Redux Toolkit?",
      },
      {
        type: "paragraph",
        text: "Imagine you have a shopping cart. Your navbar, product page, and checkout page all need access to the cart. Instead of passing data through many components, you can keep the shared state in a Redux store.",
      },
      {
        type: "list",
        items: [
          "Shopping cart state",
          "User preferences and shared UI state",
          "Complex application state used by many components",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "2. Install the Packages",
      },
      {
        type: "code",
        language: "bash",
        text: "npm install @reduxjs/toolkit react-redux",
      },
      {
        type: "paragraph",
        text: "@reduxjs/toolkit provides Redux utilities, while react-redux connects the store to your React components.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Create a Redux Slice",
      },
      {
        type: "paragraph",
        text: "A slice contains a piece of state and the reducer functions that update it. For this example, we will create a simple counter.",
      },
      {
        type: "code",
        language: "tsx",
        text: `// features/counter/counterSlice.ts
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;`,
      },
      {
        type: "heading",
        level: 2,
        text: "4. Configure the Store",
      },
      {
        type: "code",
        language: "tsx",
        text: `// lib/store.ts
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;`,
      },
      {
        type: "heading",
        level: 2,
        text: "5. Connect Redux to React",
      },
      {
        type: "paragraph",
        text: "Wrap your application with the Redux Provider so that child components can access the store. In a Next.js App Router project, place the Provider in a client component and render it from your root layout.",
      },
      {
        type: "code",
        language: "tsx",
        text: `"use client";

import { Provider } from "react-redux";
import { store } from "@/lib/store";

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}`,
      },
      {
        type: "heading",
        level: 2,
        text: "6. Read and Update State",
      },
      {
        type: "code",
        language: "tsx",
        text: `"use client";

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/store";
import { increment, decrement } from "@/features/counter/counterSlice";

export default function Counter() {
  const count = useSelector(
    (state: RootState) => state.counter.value
  );
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>
        Increase
      </button>
      <button onClick={() => dispatch(decrement())}>
        Decrease
      </button>
    </div>
  );
}`,
      },
      {
        type: "note",
        text: "Keep in mind: Redux Toolkit uses Immer internally, so writing state.value += 1 inside a reducer is safe. Do not mutate Redux state directly outside reducers.",
      },
      {
        type: "heading",
        level: 2,
        text: "Practice Project",
      },
      {
        type: "paragraph",
        text: "Build a shopping cart with add-to-cart, remove-from-cart, quantity updates, and total price calculation. This will help you understand how Redux Toolkit works in a real application.",
      },
    ],
  },

  // 2. Axios
  {
    id: 2,
    slug: "axios-for-beginners",
    title: "Axios for Beginners",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    description:
      "Learn how to install Axios, make API requests, handle loading and errors, and reuse API configuration.",
    category: "JavaScript",
    readingTime: "7 min read",
    publishedAt: "2026-10-18",
    tags: ["Axios", "API", "JavaScript", "React"],
    content: [
      {
        type: "paragraph",
        text: "Axios is a JavaScript library for making HTTP requests. You can use it to fetch data from an API, submit forms, and communicate with a backend server.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Install Axios",
      },
      {
        type: "code",
        language: "bash",
        text: "npm install axios",
      },
      {
        type: "heading",
        level: 2,
        text: "2. Make Your First GET Request",
      },
      {
        type: "paragraph",
        text: "A GET request retrieves data from a server. This example fetches a list of posts from JSONPlaceholder, a free demo API.",
      },
      {
        type: "code",
        language: "tsx",
        text: `import axios from "axios";

async function getPosts() {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );

    console.log(response.data);
  } catch (error) {
    console.error("Failed to fetch posts:", error);
  }
}

getPosts();`,
      },
      {
        type: "paragraph",
        text: "Axios automatically parses JSON responses. The response.data property contains the data returned by the API.",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Fetch Data in a React Component",
      },
      {
        type: "paragraph",
        text: "You can use useEffect to request data when a component mounts. Keep loading and error states so users know what is happening.",
      },
      {
        type: "code",
        language: "tsx",
        text: `"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type Post = {
  id: number;
  title: string;
};

export default function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await axios.get<Post[]>(
          "https://jsonplaceholder.typicode.com/posts"
        );

        setPosts(response.data.slice(0, 5));
      } catch {
        setError("Could not load posts.");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        type: "heading",
        level: 2,
        text: "4. Send Data with a POST Request",
      },
      {
        type: "paragraph",
        text: "A POST request sends data to a server. For example, you might submit a new blog post through a form.",
      },
      {
        type: "code",
        language: "tsx",
        text: `const newPost = {
  title: "My First Blog Post",
  body: "Learning how APIs work.",
  userId: 1,
};

const response = await axios.post(
  "https://jsonplaceholder.typicode.com/posts",
  newPost
);

console.log(response.data);`,
      },
      {
        type: "note",
        text: "JSONPlaceholder simulates creating a post; it does not permanently save the new post to a real database.",
      },
      {
        type: "heading",
        level: 2,
        text: "5. Create a Reusable Axios Instance",
      },
      {
        type: "paragraph",
        text: "When your app uses the same API base URL in many places, create one Axios instance. This makes configuration easier to maintain.",
      },
      {
        type: "code",
        language: "tsx",
        text: `// lib/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
});`,
      },
      {
        type: "paragraph",
        text: "You can now import api and call api.get('/posts') instead of repeating the full URL. For authenticated APIs, you can also configure request headers or interceptors when needed.",
      },
      {
        type: "heading",
        level: 2,
        text: "Practice Project",
      },
      {
        type: "paragraph",
        text: "Create a blog listing page that fetches posts, displays a loading state, handles errors, and includes a retry button. Then build a form that submits a new post.",
      },
    ],
  },

  // 3. TanStack Query
  {
    id: 3,
    slug: "tanstack-query-for-beginners",
    title: "TanStack Query for Beginners",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    description:
      "Understand server state, query keys, caching, loading states, and data fetching with TanStack Query.",
    category: "React",
    readingTime: "9 min read",
    publishedAt: "2026-10-18",
    tags: ["TanStack Query", "React", "API", "Caching"],
    content: [
      {
        type: "paragraph",
        text: "TanStack Query, previously known as React Query, helps you fetch, cache, synchronize, and update server data. It reduces the manual work involved in managing API loading and error states.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Why Use TanStack Query?",
      },
      {
        type: "paragraph",
        text: "With a basic useEffect request, you usually manage loading, error, data, and refetching yourself. TanStack Query provides tools for these common tasks and can reuse cached data between visits.",
      },
      {
        type: "heading",
        level: 2,
        text: "2. Install the Package",
      },
      {
        type: "code",
        language: "bash",
        text: "npm install @tanstack/react-query",
      },
      {
        type: "heading",
        level: 2,
        text: "3. Create a Query Provider",
      },
      {
        type: "paragraph",
        text: "The QueryClient stores query cache and configuration. In a Next.js App Router application, create it inside a client component.",
      },
      {
        type: "code",
        language: "tsx",
        text: `"use client";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () => new QueryClient()
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}`,
      },
      {
        type: "paragraph",
        text: "Render QueryProvider around the part of your app that needs TanStack Query, usually from the root layout.",
      },
      {
        type: "heading",
        level: 2,
        text: "4. Fetch Data with useQuery",
      },
      {
        type: "paragraph",
        text: "The queryKey identifies the cached query. The queryFn is the function that fetches data and should return the result or throw an error.",
      },
      {
        type: "code",
        language: "tsx",
        text: `"use client";

import { useQuery } from "@tanstack/react-query";

type Post = {
  id: number;
  title: string;
};

async function fetchPosts(): Promise<Post[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
}

export default function Posts() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isPending) return <p>Loading...</p>;

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <ul>
      {data.slice(0, 5).map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        type: "heading",
        level: 2,
        text: "5. Understand Query Keys",
      },
      {
        type: "paragraph",
        text: "A query key tells TanStack Query which data is being requested. Use a different key when the data or its filters change.",
      },
      {
        type: "code",
        language: "tsx",
        text: `["posts"]
["post", 12]
["posts", { category: "react" }]`,
      },
      {
        type: "heading",
        level: 2,
        text: "6. Understand Caching",
      },
      {
        type: "paragraph",
        text: "TanStack Query caches fetched data. By default, cached queries can become stale and be refetched under certain conditions, such as when a component mounts again or the browser window regains focus.",
      },
      {
        type: "code",
        language: "tsx",
        text: `const { data } = useQuery({
  queryKey: ["posts"],
  queryFn: fetchPosts,
  staleTime: 60 * 1000,
});`,
      },
      {
        type: "paragraph",
        text: "Here, data is considered fresh for 60 seconds. staleTime controls freshness, not how long the data remains in the cache.",
      },
      {
        type: "note",
        text: "In Next.js, keep client-side TanStack Query code in Client Components. For server-rendered data and hydration, you can learn the additional setup after mastering the basics.",
      },
      {
        type: "heading",
        level: 2,
        text: "Practice Project",
      },
      {
        type: "paragraph",
        text: "Build a posts dashboard with a search input, category filter, loading and error states, and a refresh button. Then explore useMutation to create or update data.",
      },
    ],
  },

  // 4. Performance Optimization
  {
    id: 4,
    slug: "react-performance-optimization",
    title: "React Performance Optimization for Beginners",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    description:
      "Learn practical ways to make React applications faster with better rendering, memoization, and efficient lists.",
    category: "React",
    readingTime: "10 min read",
    publishedAt: "2026-10-18",
    tags: ["React", "Performance", "useMemo", "useCallback"],
    content: [
      {
        type: "paragraph",
        text: "Performance optimization means helping your application respond quickly without adding unnecessary complexity. First identify a real bottleneck, then choose an appropriate solution.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Avoid Unnecessary State",
      },
      {
        type: "paragraph",
        text: "If a value can be calculated from existing props or state, you often do not need to store it separately. Derived state can become inconsistent when you update one value but forget another.",
      },
      {
        type: "code",
        language: "tsx",
        text: `const [price, setPrice] = useState(100);
const [quantity, setQuantity] = useState(2);

// Calculate the total instead of storing another state.
const total = price * quantity;`,
      },
      {
        type: "heading",
        level: 2,
        text: "2. Use React.memo When It Helps",
      },
      {
        type: "paragraph",
        text: "React.memo can skip re-rendering a component when its props have not changed. It is most useful when a component renders often and its rendering is expensive.",
      },
      {
        type: "code",
        language: "tsx",
        text: `import { memo } from "react";

type ProductProps = {
  name: string;
  price: number;
};

const ProductCard = memo(function ProductCard({
  name,
  price,
}: ProductProps) {
  return (
    <article>
      <h2>{name}</h2>
      <p>\${price}</p>
    </article>
  );
});

export default ProductCard;`,
      },
      {
        type: "heading",
        level: 2,
        text: "3. Understand useMemo",
      },
      {
        type: "paragraph",
        text: "useMemo caches the result of a calculation between renders while its dependencies remain unchanged. Consider it for expensive calculations, not every simple expression.",
      },
      {
        type: "code",
        language: "tsx",
        text: `import { useMemo } from "react";

const filteredProducts = useMemo(() => {
  return products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );
}, [products, search]);`,
      },
      {
        type: "heading",
        level: 2,
        text: "4. Understand useCallback",
      },
      {
        type: "paragraph",
        text: "useCallback caches a function reference between renders while its dependencies remain unchanged. It can help when passing callbacks to memoized child components or when a stable function reference is required.",
      },
      {
        type: "code",
        language: "tsx",
        text: `import { useCallback, useState } from "react";

const [count, setCount] = useState(0);

const handleIncrease = useCallback(() => {
  setCount((current) => current + 1);
}, []);`,
      },
      {
        type: "note",
        text: "Do not add memo, useMemo, and useCallback everywhere. Measure first. These tools have their own complexity and are not guaranteed to improve every component.",
      },
      {
        type: "heading",
        level: 2,
        text: "5. Optimize Images and Lists",
      },
      {
        type: "list",
        items: [
          "Use appropriately sized, compressed images.",
          "Use Next.js Image for optimized images when suitable.",
          "Always provide stable keys when rendering lists.",
          "Avoid rendering large lists unnecessarily; consider virtualization for very long lists.",
          "Load heavy components only when they are needed.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "6. Measure Before Optimizing",
      },
      {
        type: "paragraph",
        text: "Use React DevTools Profiler to find components that render frequently or take a long time to render. Also inspect browser performance tools and network requests to find slow resources.",
      },
      {
        type: "heading",
        level: 2,
        text: "Practice Project",
      },
      {
        type: "paragraph",
        text: "Build a product listing page with search, category filters, and many product cards. Measure its behavior, identify the slowest part, and apply only the optimizations that make a measurable difference.",
      },
    ],
  },
];
