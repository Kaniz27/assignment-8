import React from "react";

const BlogsPage = () => {
  return (
    
    <div className="container mx-auto py-12 px-6 space-y-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
        📘 React Blogs
      </h1>

      {/* 1️⃣ useState */}
      <article className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          ১. What is useState and how does it work in React?
        </h2>
        <p className="text-gray-700">
          <strong>useState</strong> হলো React-এর একটি Hook, যা component-এর ভিতরে data
          (state) সংরক্ষণ ও পরিবর্তন করতে ব্যবহৃত হয়। এটি React-কে জানায় যে
          component-এর কিছু data পরিবর্তন হতে পারে, এবং সেই অনুযায়ী React UI
          পুনরায় render করে।
        </p>

        <pre className="bg-gray-100 text-sm p-3 mt-3 rounded-md overflow-x-auto">
{`const [count, setCount] = useState(0);`}
        </pre>

        <p className="text-gray-600 mt-3">
          যখন <code>setCount()</code> দিয়ে মান পরিবর্তন করা হয়, React component-টি
          আবার render হয় এবং UI আপডেট হয়।
        </p>
      </article>

      {/* 2️⃣ useEffect */}
      <article className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          ২. What is the purpose of useEffect in React?
        </h2>
        <p className="text-gray-700">
          <strong>useEffect</strong> React Hook যা component render হওয়ার পরে side
          effects handle করার জন্য ব্যবহৃত হয় — যেমন API call, data fetch, বা event
          listener add/remove করা।
        </p>

        <pre className="bg-gray-100 text-sm p-3 mt-3 rounded-md overflow-x-auto">
{`useEffect(() => {
  console.log("Component loaded!");
}, []);`}
        </pre>

        <p className="text-gray-600 mt-3">
          এখানে <code>[]</code> মানে হলো effect শুধু প্রথমবার render-এর সময় চলবে।
        </p>
      </article>

      {/* 3️⃣ Custom Hook */}
      <article className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          ৩. What is a custom hook in React and when should you use one?
        </h2>
        <p className="text-gray-700">
          <strong>Custom Hook</strong> হলো এমন একটি function যা এক বা একাধিক
          React Hook ব্যবহার করে তৈরি হয়, পুনরায় ব্যবহারযোগ্য logic বানানোর জন্য।
        </p>

        <pre className="bg-gray-100 text-sm p-3 mt-3 rounded-md overflow-x-auto">
{`function useCounter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  return { count, increment };
}`}
        </pre>

        <p className="text-gray-600 mt-3">
          এটি তখন ব্যবহার করো যখন একই logic বারবার বিভিন্ন component-এ দরকার হয়।
        </p>
      </article>

      {/* 4️⃣ Controlled vs Uncontrolled */}
      <article className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          ৪. Difference between controlled and uncontrolled components? Which one is better?
        </h2>

        <div className="text-gray-700 mb-3 space-y-2">
          <p>
            <strong>Controlled:</strong> React state দিয়ে input control করা হয়। (e.g.{" "}
            <code>{"<input value={value} onChange={handleChange} />"}</code>)
          </p>
          <p>
            <strong>Uncontrolled:</strong> DOM নিজে value রাখে; React refs দিয়ে
            access করা হয়। (e.g.{" "}
            <code>{"<input defaultValue='Hello' />"}</code>)
          </p>
        </div>

        <p className="text-gray-600">
          ✅ সাধারণত <strong>controlled components</strong> ভালো কারণ এগুলো predictable,
          testable এবং সহজে manage করা যায়।
        </p>
      </article>

      {/* 5️⃣ useFormStatus */}
      <article className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          ৫. Tell us something about useFormStatus()
        </h2>
        <p className="text-gray-700">
          <strong>useFormStatus()</strong> হলো React 18+ এর নতুন Hook যা form
          submission-এর status (pending, success, error) track করার জন্য ব্যবহৃত হয়।
          এটি মূলত React Server Actions এর সাথে কাজ করে।
        </p>

        <pre className="bg-gray-100 text-sm p-3 mt-3 rounded-md overflow-x-auto">
{`import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}`}
        </pre>

        <p className="text-gray-600 mt-3">
          form submit হওয়ার সময় <code>pending</code> true থাকে, ফলে button disable করা
          যায় বা loading দেখানো যায়।
        </p>
      </article>
    </div>
  );
};

export default BlogsPage;
