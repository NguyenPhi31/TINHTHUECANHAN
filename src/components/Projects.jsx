import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe, ArrowRight } from 'lucide-react';

const ProjectCard = ({ title, description, image, tags, github, demo }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500"
  >
    <div className="relative h-64 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <div className="flex gap-4">
          <a href={demo} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-gray-900 rounded-full hover:bg-primary-500 hover:text-white transition-colors">
            <ExternalLink size={20} />
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-gray-900 rounded-full hover:bg-primary-500 hover:text-white transition-colors">
            <Globe size={20} />
          </a>
        </div>
      </div>
    </div>
    <div className="p-8">
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <span key={index} className="px-3 py-1 bg-primary-50 text-primary-600 text-xs font-bold rounded-lg uppercase tracking-wider">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed">
        {description}
      </p>
      <a href={demo} className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 group-hover:gap-4 transition-all">
        Chi tiết dự án
        <ArrowRight size={16} />
      </a>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: 'Hệ thống Quản lý Freelance',
      description: 'Nền tảng giúp kết nối nhà tuyển dụng và sinh viên làm thêm, tích hợp AI để gợi ý công việc phù hợp.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
      tags: ['Next.js', 'Supabase', 'Tailwind', 'Gemini AI'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Website Thương mại Điện tử',
      description: 'Cửa hàng trực tuyến hiện đại với giỏ hàng, thanh toán Stripe và bảng điều khiển quản lý sản phẩm.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Ứng dụng Theo dõi Sức khỏe',
      description: 'Ứng dụng mobile và web đồng bộ hóa dữ liệu tập luyện, chế độ ăn uống và phân tích giấc ngủ.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
      tags: ['React Native', 'Firebase', 'Chart.js'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-primary-600 font-bold tracking-widest uppercase text-sm">Danh mục dự án</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Dự án tiêu biểu</h2>
            <div className="w-20 h-1.5 bg-primary-500 mt-4 rounded-full"></div>
            <p className="text-gray-600 mt-6 leading-relaxed">
              Dưới đây là một số dự án thực tế tôi đã triển khai, thể hiện khả năng giải quyết vấn đề 
              và tư duy sản phẩm chuyên nghiệp.
            </p>
          </div>
          <button className="px-8 py-3 border-2 border-gray-100 rounded-2xl font-bold hover:bg-gray-50 transition-all hover:border-primary-100">
            Xem tất cả
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
