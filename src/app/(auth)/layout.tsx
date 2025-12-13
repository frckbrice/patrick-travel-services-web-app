import { ReactNode } from 'react';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 relative overflow-hidden">
      {/* Gradient Background Orbs */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#91008e]/10 via-[#a50051]/5 to-transparent dark:from-primary/30 dark:via-blue-600/20 dark:to-transparent rounded-full blur-3xl opacity-30 dark:opacity-40"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#2c014f]/10 via-[#91008e]/5 to-transparent dark:from-purple-600/20 dark:via-blue-600/15 dark:to-transparent rounded-full blur-3xl opacity-30 dark:opacity-40"></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-0">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-white border-2 border-[#4346db] dark:border-border shadow-lg shadow-[#91008e]/20 dark:shadow-card/20 hover:shadow-xl hover:shadow-[#91008e]/30 dark:hover:shadow-card/30 transition-shadow">
              <Image
                src="/images/app-logo.png"
                alt="Patrick Travel Services"
                width={120}
                height={120}
                className="object-contain"
                style={{ width: 'auto', height: 'auto' }}
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[#a50051] dark:text-blue-400">
            Patrick Travel Services
          </h1>
          <p className="text-gray-700 dark:text-gray-400 mt-2">
            Immigration Services Management Platform
          </p>
        </div>

        {/* Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 Patrick Travel Services. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
