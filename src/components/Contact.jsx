import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const { error } = await supabase
        .from('messages')
        .insert([
          { 
            sender_name: formData.name, 
            sender_email: formData.email, 
            content: formData.message 
          }
        ]);

      if (error) throw error;
      
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setError('Có lỗi xảy ra. Vui lòng thử lại sau.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-primary-600 font-bold tracking-widest uppercase text-sm">Kết nối</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-8">Liên hệ với tôi</h2>
            <div className="w-20 h-1.5 bg-primary-500 rounded-full mb-8"></div>
            
            <p className="text-gray-600 mb-12 text-lg leading-relaxed">
              Bạn có dự án cần thực hiện hoặc chỉ muốn trao đổi về công nghệ? 
              Đừng ngần ngại để lại lời nhắn, tôi sẽ phản hồi sớm nhất có thể.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Email</h4>
                  <p className="text-lg font-bold text-gray-900">contact@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Điện thoại</h4>
                  <p className="text-lg font-bold text-gray-900">+84 123 456 789</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Địa điểm</h4>
                  <p className="text-lg font-bold text-gray-900">Hà Nội, Việt Nam</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Gửi thành công!</h3>
                <p className="text-gray-600">Cảm ơn bạn đã nhắn tin. Tôi sẽ liên hệ lại sớm.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Họ tên</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary-500 outline-none transition-all"
                    placeholder="Nhập tên của bạn"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Email</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary-500 outline-none transition-all"
                    placeholder="example@gmail.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Tin nhắn</label>
                  <textarea
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-primary-500 outline-none transition-all resize-none"
                    placeholder="Lời nhắn của bạn..."
                  ></textarea>
                </div>
                {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                <button
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-800 transition-all hover:shadow-xl hover:-translate-y-1 disabled:opacity-70"
                >
                  {isSubmitting ? 'Đang gửi...' : 'Gửi lời nhắn'}
                  <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
