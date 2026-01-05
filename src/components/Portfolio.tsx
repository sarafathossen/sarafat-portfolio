import React, { useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Button } from './ui/button';
import { 
  Diamond, 
  Download, 
  Menu, 
  Camera, 
  Briefcase, 
  MessageCircle,
  TrendingUp,
  Search,
  Megaphone,
  FileText,
  Monitor,
  Share2,
  BarChart3,
  ArrowRight,
  Star,
  StarHalf,
  Mail,
  Phone,
  ExternalLink,
  Github,
  Facebook,
  Linkedin
} from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scaleOnHover = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  };

  const services = [
    {
      icon: Monitor,
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces using React, Vue.js, and modern CSS frameworks."
    },
    {
      icon: Search,
      title: "Backend Development",
      description: "Creating robust server-side applications with Node.js, Express, and database integration."
    },
    {
      icon: FileText,
      title: "Full Stack Development",
      description: "End-to-end web application development from database design to user interface implementation."
    },
    {
      icon: Megaphone,
      title: "API Development",
      description: "Designing and building RESTful APIs and GraphQL endpoints for seamless data communication."
    },
    {
      icon: Share2,
      title: "Web Performance",
      description: "Optimizing website speed, SEO, and user experience for better conversion rates."
    },
    {
      icon: BarChart3,
      title: "Database Design",
      description: "Designing efficient database schemas and implementing data management solutions."
    }
  ];

  const projects = [
    {
      title: "Decor Sheba - Service Booking",
      category: "Full Stack MERN",
      description: "The Home Decorator Management System is designed to make home decoration service management simple, efficient, and organized. This platform helps manage bookings, decorators, work status, and customer interactions smoothly, reducing manual work and improving overall service quality.",
      liveLink: "https://decor-sheba.netlify.app/",
      serverRepo: "https://github.com/sarafathossen/home-decore-server",
      clientRepo: "https://github.com/sarafathossen/home-decore-claint",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOeQ1X_Plw-h74BIPAP2pCNP9T3hFncnyqKdtPI8z_kOEvh1cgU1JhD6MhPPSMk-NHRQrM_2MMhlh6eZsuxQ6qJhgquVaUVloD4NOqgQUlbOiyTuITsw4EtgECf6YSccBe4WlvmXX2G8JqOHKEh9xtsRd-E1IJdu5gBDui_9lJ2qfSU0dcIP5mHoJSvp1sEH0JDum1RDiiRgN5l90NVl9pqFRIzJ1-XWZpaJcXQPL_aR1JFaUcXX_uI29PNKit_LZakcLhFAP_8IvN",
      filter: "Full Stack"
    },
    {
      title: "Workly - Service Booking",
      category: "React & Node.js",
      description: "Through this website, a customer will be able to place a service order, view the ordered service on their 'My Booking' page, post their own services, edit or delete them, book services offered by others, and give ratings and reviews.",
      liveLink: "https://workly-web.netlify.app/",
      clientRepo: "https://github.com/sarafathossen/workly",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDun_vXNbj4IpsMkDmenl1aCD8gz4wjuTWAr73oSGwgX6ODCO8l82ntACTbayBTM8s2Hob7wGvQtMDBM--5BBvmTrLkIAs5UHF0sXZtt4KC99Z0_H2WKFkCrw40XxF-HvBNFKRxpSzD05S2JoBnvnrJC84ltbbxnxD3zb0yvB9whhgg_7v_PiX3YTFRRFTHtcA1uahpQtxZ-KKFDL30J0xkE8BYQSplYDpaUct6qrR5xpBGqxj7fn_804lXd9l6h3pH7OAruRPudynG",
      filter: "Full Stack"
    },
    {
      title: "Game Hub - Gaming Site",
      category: "React Application",
      description: "Here, users can browse various apps, but if they want to click on an app to see its details, they must log in first; only then will they be able to view the details.",
      liveLink: "https://game-hub-apps.netlify.app/",
      clientRepo: "https://github.com/sarafathossen/mobile-hub",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLZsJxtj7OE0K_7a5bvzxjAzgsbJ0NCfZQNm7F9Lb9zoqxshCyw-UNa8j8f1qfIPMZT8s1sn-_jQBqrXekN7xIRI95T2s4O63szwHwX5W_CIIICNf0MK4w3dc84-0hL3bce3dzlutntiYqhnN-ju_nP-2TLS-dBYx0NTH4BhZCcIn-tXBe6Hh6gRNG5GpkVha27kP-nAe5VY51BOeiSV2ULlR8VGpHlanU5mx8yvm8PJ76GQ3sx6D1833UzlaNHYVm76IOqdh1cz0g",
      filter: "Frontend"
    }
  ];

  const testimonials = [
    {
      rating: 5,
      text: "Sarafat delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise made the entire process smooth and efficient.",
      name: "Ahmed Rahman",
      position: "CEO, TechStart BD",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUxSCXNYKaoi_zNJQwjqD3j9S8UIyHxM7nlcs0JEI076c8IENcJTosla7cRmopfVf52uhgu-ZnjOug_7xkteSE-jFNw6BqrYcv6FDtj7NO5wHH0CTNovEo_ViiOuJq1yD2ls61_cZmj3bmvwMoC0WDvO_a1NKJs0TsntKhNVw7WCSFZaPBTnmTwxSgMY8HVjotYSYa2YmcBdDd0S9cbd9W1WYGlaEWi53Do6Wyq-TbqleSN_en93xQiUBjwLylHjBV-O_CvImOewK_"
    },
    {
      rating: 5,
      text: "Working with Sarafat was a game-changer for our startup. He built a robust full-stack application that handles our growing user base perfectly. Highly recommended!",
      name: "Fatima Khan",
      position: "Founder, Digital Solutions",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXfgvIffoVAHJ3RZ_7Eyr2SHUbUXJxQIDJJrbg4dBE7z9fbAYQWz4eG-NxOQPHyOPwO2SdbcWlS08feNP0JzAYth9Z8JUK4tyBbAEbn9FK_AJgkfOvW1HVdeO_4EDU2-Hy0o8TyktOieoLVXlYLWP22S9ODErTuWNLy5a3N3V6uM1cqkaeqVpGD3b46M1Gw-SjPRf1wQglcJJc3gb_qkhC4OjofrjJvYMLA09juyTHdvcCZio5lf89fhZa3fG96ZMtJ7dooQTpnRES"
    },
    {
      rating: 4.5,
      text: "Professional, reliable, and incredibly skilled. Sarafat transformed our outdated website into a modern, responsive platform that our customers love using.",
      name: "Mohammad Ali",
      position: "Director, Green Tech",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRB3SRbUyuTyJbkQIrU5MFq0EW0RZCIsoXRE28adCpSsk3yx8jffzdL8ydLos4PWbDZm7Av3BwcXJehyfINRsLqoBHh51AOCPGUQrSTQ6iA9Vgm4xY7cAuScm4NoeyOnJWphsDLgTx9MoIrhRsCdXRrtgpOuKmHE2bpZs5mx3HzHicx2iDFpy4WakuZrJz-pEikHoU8ddrKdpCC3dp81yV_cXgcgQ3cZilaYm9pug7Em0sX3Kwy4NGhQeX7FOj89FHMS05eJHZhH_o"
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.filter === activeFilter);

  const renderStars = (rating: number) => {
    const stars: React.ReactElement[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-primary text-primary" />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="w-4 h-4 fill-primary text-primary" />);
    }

    return stars;
  };

  return (
    <div className="dark bg-background-dark text-white overflow-x-hidden antialiased selection:bg-primary selection:text-background-dark">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 z-50 w-full border-b border-surface-dark bg-background-dark/95 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-dark text-primary"
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
              >
                <Diamond className="w-6 h-6" />
              </motion.div>
              <h2 className="text-lg font-bold tracking-tight text-white">Sarafat Hossen</h2>
            </motion.div>
            
            {/* Desktop Menu */}
            <motion.div 
              className="hidden items-center gap-8 lg:flex"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {['Home', 'About', 'Services', 'Portfolio', 'Testimonials', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  variants={fadeInUp}
                  className="text-sm font-medium text-white transition-colors hover:text-primary"
                  href={`#${item.toLowerCase().replace(' ', '')}`}
                  whileHover={{ y: -2 }}
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>
            
            {/* CTA */}
            <motion.div {...scaleOnHover}>
              <Button className="hidden lg:block bg-primary text-background-dark hover:bg-white hover:text-background-dark transition-transform hover:scale-105 active:scale-95">
                Hire Me
              </Button>
            </motion.div>
            
            {/* Mobile Menu Button */}
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" className="lg:hidden text-white hover:text-primary">
                <Menu className="w-6 h-6" />
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="relative flex flex-col pt-16">
        {/* Hero Section */}
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 py-12 lg:px-8" id="home">
          <motion.div 
            className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-12 lg:flex-row lg:justify-between"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            {/* Hero Content */}
            <motion.div 
              className="flex flex-col gap-6 lg:max-w-2xl"
              variants={fadeInLeft}
            >
              <motion.div 
                className="flex items-center gap-2"
                variants={fadeInUp}
              >
                <motion.span 
                  className="rounded-full bg-surface-dark px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary"
                  animate={{ 
                    boxShadow: ["0 0 0 0 rgba(242, 242, 13, 0.4)", "0 0 0 10px rgba(242, 242, 13, 0)", "0 0 0 0 rgba(242, 242, 13, 0)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Full Stack Web Developer
                </motion.span>
              </motion.div>
              
              <motion.h1 
                className="text-5xl font-black leading-tight tracking-tight text-white lg:text-7xl"
                variants={fadeInUp}
              >
                Hi, I'm <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white"
                  animate={{ 
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  Sarafat Hossen
                </motion.span>
              </motion.h1>
              
              <motion.p 
                className="max-w-xl text-lg text-gray-400"
                variants={fadeInUp}
              >
                I create modern, responsive web applications using cutting-edge technologies. From frontend interfaces to backend APIs, I build complete digital solutions that drive business growth.
              </motion.p>
              
              <motion.div 
                className="mt-4 flex flex-wrap gap-4"
                variants={fadeInUp}
              >
                <motion.div {...scaleOnHover}>
                  <Button 
                    className="bg-primary text-background-dark hover:bg-white hover:text-background-dark"
                    asChild
                  >
                    <a 
                      href="https://drive.google.com/file/d/1iqSnZ-vLpQZLyPL8ArWraxLJo9zLIZBa/view?usp=sharing" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Download Resume
                      <motion.div
                        animate={{ y: [0, -2, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Download className="ml-2 w-5 h-5" />
                      </motion.div>
                    </a>
                  </Button>
                </motion.div>
                <motion.div {...scaleOnHover}>
                  <Button variant="outline" className="bg-surface-dark border-white/10 text-white hover:bg-surface-darker hover:text-primary">
                    Contact Me
                  </Button>
                </motion.div>
              </motion.div>
              
              {/* Social Links */}
              <motion.div 
                className="mt-8 flex flex-wrap gap-4"
                variants={staggerContainer}
              >
                {[
                  { icon: Facebook, label: "Facebook", url: "https://www.facebook.com/sarafat.hossen.14" },
                  { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/sarafathossen/" },
                  { icon: Github, label: "GitHub", url: "https://github.com/sarafathossen" }
                ].map((social, index) => (
                  <motion.a
                    key={social.label}
                    variants={fadeInUp}
                    className="group flex items-center gap-3 rounded-full border border-surface-dark bg-background-dark/50 px-4 py-2 hover:border-primary/50"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <motion.span 
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-dark text-white transition-colors group-hover:bg-primary group-hover:text-background-dark"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      <social.icon className="w-4 h-4" />
                    </motion.span>
                    <span className="text-sm font-medium text-gray-300">{social.label}</span>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
            
            {/* Hero Image */}
            <motion.div 
              className="relative flex justify-center lg:justify-end"
              variants={fadeInRight}
            >
              <motion.div 
                className="absolute inset-0 -z-10 bg-primary/20 blur-[100px] rounded-full"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              ></motion.div>
              <motion.div 
                className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl border border-surface-dark bg-surface-dark shadow-2xl lg:max-w-lg"
                style={{
                  backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7SqmVNRkB4vn0nK3aU-ID3ByRRE67AyIOUgeDB1dl8feaNhiSr9GRshtuHHtWWXwybr8N9w0P8vHburvA-DWX0xQGguSmB5of7b404mpGx-z0CcEr7vX7ZMEYyyw-ByVbiAOvc4I1E0pysacMQXk27bSJdQkQLwOs7WHe0OZHm5s1grWvTcS2GEkZ-2sdcpNN4lGOlFFRUg929FIJv7fetxh9woNTApoxGHxt1YUeH5PxgFNTH88TyeRhlp7FqW4UaXlhETqdC4HG')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60"></div>
                
                {/* Achievement Badge */}
                <motion.div 
                  className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/10 bg-surface-darker/90 p-4 backdrop-blur-md"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-background-dark"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <TrendingUp className="w-6 h-6" />
                    </motion.div>
                    <div>
                      <p className="text-xs text-gray-400">Total Projects Completed</p>
                      <motion.p 
                        className="text-lg font-bold text-white"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        50+
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <motion.section 
          className="border-y border-surface-dark bg-surface-darker py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto max-w-[1280px] px-6">
            <motion.div 
              className="grid grid-cols-1 gap-8 md:grid-cols-3"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {[
                { number: "3", suffix: "Years", description: "Experience in Web Development" },
                { number: "50", suffix: "+", description: "Projects Completed Successfully" },
                { number: "24/7", suffix: "", description: "Available for Support" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex flex-col items-center justify-center gap-2 text-center md:items-start md:text-left md:border-l md:border-surface-dark md:pl-8 first:md:border-l-0 first:md:pl-0"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-baseline gap-1">
                    <motion.span 
                      className="text-4xl font-bold text-white"
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2, duration: 0.6 }}
                    >
                      {stat.number}
                    </motion.span>
                    <motion.span 
                      className="text-xl font-bold text-primary"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3, duration: 0.6 }}
                    >
                      {stat.suffix}
                    </motion.span>
                  </div>
                  <motion.p 
                    className="text-sm font-medium text-gray-400"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.6, duration: 0.6 }}
                  >
                    {stat.description}
                  </motion.p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
        {/* About Section */}
        <section className="py-20 lg:py-28" id="about">
          <div className="mx-auto max-w-[1280px] px-6">
            <motion.div 
              className="grid gap-16 lg:grid-cols-2 lg:items-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div 
                className="relative"
                variants={fadeInLeft}
              >
                <motion.div 
                  className="aspect-square w-full max-w-lg overflow-hidden rounded-2xl bg-surface-dark"
                  style={{
                    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUNKgGxr3tZiNqrleE_BNyntlxZDEmG3o3g9X8IEkYE-rIH7L8nUlrPgEVrLrMvmMuskLr0Rn8q0lqVCeY7l7AZWOr2ttI21Kery8NMMpQplqHeU1c7ZJ6qtfdfGez1oUVP5MXIDucs0zOlmDFF-MmkXCVk87JzKqRUMXnuEusVzUdC0FdzXZWJ4koK8BYm5C8OVlewpkwYSo0F8X0CWBIVSVQtFvJlWNtL0O_y-fEb29olR6wt3o2UdBZokbSOvDD-AjcH6Adjdec')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                  whileHover={{ scale: 1.02, rotate: 1 }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
                <motion.div 
                  className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl border-2 border-primary/20"
                  animate={{ 
                    x: [0, 5, 0],
                    y: [0, -5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                ></motion.div>
              </motion.div>
              
              <motion.div 
                className="flex flex-col gap-8"
                variants={fadeInRight}
              >
                <motion.div variants={fadeInUp}>
                  <motion.span 
                    className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    About Me
                  </motion.span>
                  <h2 className="text-3xl font-bold leading-tight text-white lg:text-4xl">Who I Am</h2>
                </motion.div>
                
                <motion.div 
                  className="space-y-4 text-gray-400 leading-relaxed"
                  variants={staggerContainer}
                >
                  <motion.p variants={fadeInUp}>
                    I am a passionate Full Stack Web Developer with 3+ years of experience in creating modern, scalable web applications. My journey started with frontend development and evolved into mastering both client and server-side technologies.
                  </motion.p>
                  <motion.p variants={fadeInUp}>
                    I specialize in React, Node.js, and modern JavaScript frameworks. My approach combines clean code practices with user-centered design to deliver applications that not only look great but perform exceptionally well.
                  </motion.p>
                </motion.div>
                
                <motion.div 
                  className="flex flex-col gap-4 sm:flex-row"
                  variants={staggerContainer}
                >
                  {[
                    { icon: Mail, label: "Email Me", value: "hello.sarafat@gmail.com" },
                    { icon: Phone, label: "Call Me", value: "+8801750187656" }
                  ].map((contact, index) => (
                    <motion.div
                      key={contact.label}
                      variants={fadeInUp}
                      className="flex items-center gap-3 rounded-lg bg-surface-dark p-4"
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        <contact.icon className="w-5 h-5 text-primary" />
                      </motion.div>
                      <div>
                        <p className="text-xs text-gray-400">{contact.label}</p>
                        <p className="font-medium text-white">{contact.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="bg-surface-darker py-20 lg:py-28" id="services">
          <div className="mx-auto max-w-[1280px] px-6">
            <motion.div 
              className="mb-16 flex flex-col items-center text-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <motion.span 
                className="mb-2 text-sm font-bold uppercase tracking-wider text-primary"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                What I Offer
              </motion.span>
              <motion.h2 
                className="text-3xl font-bold text-white lg:text-4xl"
                variants={fadeInUp}
              >
                My Services
              </motion.h2>
              <motion.p 
                className="mt-4 max-w-2xl text-gray-400"
                variants={fadeInUp}
              >
                I provide a wide range of digital marketing services designed to boost your online visibility and drive revenue.
              </motion.p>
            </motion.div>
            
            <motion.div 
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="group relative overflow-hidden rounded-xl bg-surface-dark p-8 transition-all hover:-translate-y-1 hover:bg-surface-darker hover:shadow-xl hover:shadow-primary/5"
                    whileHover={{ 
                      scale: 1.05,
                      y: -10,
                      boxShadow: "0 20px 40px rgba(242, 242, 13, 0.1)"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-background-dark text-primary group-hover:bg-primary group-hover:text-background-dark transition-colors"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <IconComponent className="w-8 h-8" />
                    </motion.div>
                    <motion.h3 
                      className="mb-3 text-xl font-bold text-white"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {service.title}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-400"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                    >
                      {service.description}
                    </motion.p>
                    <motion.a 
                      className="mt-6 inline-flex items-center text-sm font-bold text-primary hover:text-white" 
                      href="#"
                      whileHover={{ x: 5 }}
                    >
                      Learn More 
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="ml-1 w-4 h-4" />
                      </motion.div>
                    </motion.a>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-20 lg:py-28" id="portfolio">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">Portfolio</span>
                <h2 className="text-3xl font-bold text-white lg:text-4xl">Featured Projects</h2>
              </div>
              
              {/* Filters */}
              <div className="flex flex-wrap gap-2">
                {['All', 'Frontend', 'Backend', 'Full Stack'].map((filter) => (
                  <Button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    variant={activeFilter === filter ? "default" : "outline"}
                    className={`rounded-full ${
                      activeFilter === filter 
                        ? "bg-primary text-background-dark hover:bg-primary/90" 
                        : "border-surface-dark bg-transparent text-white hover:border-primary hover:text-primary"
                    }`}
                  >
                    {filter}
                  </Button>
                ))}
              </div>
            </div>
            
            <motion.div 
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {filteredProjects.map((project, index) => (
                <motion.div 
                  key={index} 
                  variants={fadeInUp}
                  className="group relative overflow-hidden rounded-xl bg-surface-dark"
                  whileHover={{ y: -5 }}
                >
                  <div 
                    className="aspect-video w-full bg-surface-darker"
                    style={{
                      backgroundImage: `url('${project.image}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60"></div>
                    <motion.div 
                      className="absolute inset-0 flex items-end p-6"
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex gap-2">
                        <motion.a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-background-dark hover:bg-white transition-colors"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink className="w-3 h-3" />
                          Live
                        </motion.a>
                        {project.clientRepo && (
                          <motion.a
                            href={project.clientRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 rounded-full bg-surface-dark border border-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white hover:text-background-dark transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Github className="w-3 h-3" />
                            Client
                          </motion.a>
                        )}
                        {project.serverRepo && (
                          <motion.a
                            href={project.serverRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 rounded-full bg-surface-dark border border-white/20 px-3 py-1 text-xs font-bold text-white hover:bg-white hover:text-background-dark transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Github className="w-3 h-3" />
                            Server
                          </motion.a>
                        )}
                      </div>
                    </motion.div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
                    <p className="text-sm text-primary mb-3">{project.category}</p>
                    <p className="text-sm text-gray-400 leading-relaxed">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div 
              className="mt-12 flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  className="border-surface-dark bg-transparent text-white hover:border-primary hover:text-primary"
                  asChild
                >
                  <a 
                    href="https://github.com/sarafathossen" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    View More Projects
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-surface-darker py-20 lg:py-28" id="testimonials">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="mb-16 flex flex-col items-center text-center">
              <span className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">Testimonial</span>
              <h2 className="text-3xl font-bold text-white lg:text-4xl">Client Feedback</h2>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex flex-col rounded-xl bg-surface-dark p-8">
                  <div className="mb-4 flex text-primary">
                    {renderStars(testimonial.rating)}
                  </div>
                  <p className="mb-6 flex-1 text-gray-300 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div 
                      className="h-12 w-12 rounded-full bg-gray-600"
                      style={{
                        backgroundImage: `url('${testimonial.avatar}')`,
                        backgroundSize: 'cover'
                      }}
                    ></div>
                    <div>
                      <h4 className="font-bold text-white">{testimonial.name}</h4>
                      <p className="text-xs text-gray-400">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-surface-dark bg-background-dark pt-20 pb-10">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-background-dark">
                    <Diamond className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">Sarafat Hossen</h2>
                </div>
                <p className="max-w-sm text-sm text-gray-400">
                  Let's build something amazing together. Ready to bring your ideas to life with modern web technologies.
                </p>
              </div>
              
              <div className="flex flex-col items-center gap-4 md:items-end">
                <h3 className="text-lg font-bold text-white">Ready to start?</h3>
                <Button className="min-w-[160px] bg-primary text-background-dark hover:bg-white hover:text-background-dark">
                  Let's Talk
                </Button>
              </div>
            </div>
            
            <div className="my-10 h-px w-full bg-surface-dark"></div>
            
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <p className="text-sm text-gray-500">© 2024 Sarafat Hossen. All rights reserved.</p>
              <div className="flex gap-6">
                <a className="text-sm text-gray-400 hover:text-primary" href="#">Privacy Policy</a>
                <a className="text-sm text-gray-400 hover:text-primary" href="#">Terms of Service</a>
                <a className="text-sm text-gray-400 hover:text-primary" href="#">Cookies Settings</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Portfolio;