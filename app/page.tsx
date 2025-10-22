'use client';


import { Button, message } from "antd";

export default function Home() {
  const showMessage = () => {
    message.success('Your static Next.js site has been deployed to GitHub Pages!');
  };
  
  return (
    <main>
      <div className="bg-amber-300">Next.js on GitHub Pages</div>
      <Button onClick={showMessage}>Deploy your static Next.js site to GitHub Pages.</Button>
    </main>
  );
}