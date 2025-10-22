// app/ClientButton.tsx (клиентский компонент)
'use client';

import { Button, message } from 'antd';

export default function ClientButton() {
  const showMessage = () => {
    message.success('Your static Next.js site has been deployed to GitHub Pages!');
    console.log('13')
  };

  return <Button onClick={showMessage}>Deploy your static Next.js site to GitHub Pages.</Button>;
}
