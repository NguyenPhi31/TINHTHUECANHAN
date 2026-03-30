import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Link as LinkIcon, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary-600 uppercase bg-primary-50 rounded-full">
              Full-stack Developer
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Xin chào, tôi là <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-emerald-600">
                Nguyễn Văn A
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Tôi là một lập trình viên Full-stack chuyên xây dựng các ứng dụng web hiện đại,
              tối ưu hóa trải nghiệm người dùng và hiệu suất hệ thống. Đam mê học hỏi công nghệ mới
              và giải quyết những thách thức kỹ thuật phức tạp.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#projects"
                className="group px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-800 transition-all hover:shadow-xl hover:-translate-y-1"
              >
                Xem dự án
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="#"
                className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold flex items-center gap-2 hover:border-primary-200 hover:bg-gray-50 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <Download size={20} />
                Tải CV
              </a>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="p-3 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                <Globe size={24} />
              </a>
              <a href="#" className="p-3 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                <LinkIcon size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full h-[500px] flex items-center justify-center">
              <div className="w-80 h-80 bg-gradient-to-tr from-primary-500 to-emerald-400 rounded-3xl rotate-12 absolute animate-pulse"></div>
              <div className="w-80 h-80 bg-white rounded-3xl rotate-6 absolute shadow-2xl overflow-hidden border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover -rotate-6 scale-110"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
