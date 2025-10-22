import '@ant-design/v5-patch-for-react-19';
import './globals.css'
import type { Metadata } from 'next';
// @ts-ignore
import { AntdRegistry } from '@ant-design/nextjs-registry';


export const metadata: Metadata = {
  title: 'Next.js on GitHub Pages',
  description: 'Deploy your static Next.js site to GitHub Pages.',
};

const RootLayout = ({ children }: React.PropsWithChildren) => (
  <html suppressHydrationWarning lang="en">
    <body suppressHydrationWarning>
      <AntdRegistry>{children}</AntdRegistry>
    </body>
  </html>
);

export default RootLayout;
