import logo from '../assets/icons/img1.png';
import logo2 from '../assets/icons/img2.png';
import whatsNews1 from '../assets/images/whatsnew/whats_news_details1.png';
import whatsNews2 from '../assets/images/whatsnew/whats_news_details2.png';
import whatsNews3 from '../assets/images/whatsnew/whats_news_details3.png';
import whatsNews4 from '../assets/images/whatsnew/whats_news_details4.png';
import whatsNews5 from '../assets/images/whatsnew/whats_news_details5.png';
import whatsNews6 from '../assets/images/whatsnew/whats_news_details6.png';


const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Category", href: "/category" },
  { name: "Contact", href: "/contact" },
];

 const newsCards = [
    {
      id: 1,
      image:
        whatsNews1,
      title:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.",
      author: "Solomon",
      time: "2 hours ago",
    },
    {
      id: 2,
      image:
        whatsNews2,
      title: "Breaking News: Major developments in technology sector today.",
      author: "Sarah",
      time: "1 hour ago",
    },
    {
      id: 3,
      image:
        whatsNews3,
      title: "Sports Update: Team wins championship in thrilling finale.",
      author: "James",
      time: "30 minutes ago",
    },
    {
      id: 4,
      image:
        whatsNews4,
      title: "Health Alert: New wellness tips for a better lifestyle.",
      author: "Emma",
      time: "45 minutes ago",
    },
    {
      id: 5,
      image:
        whatsNews5,
      title: "Entertainment: Celebrity announces new upcoming projects.",
      author: "Michael",
      time: "20 minutes ago",
    },
    {
      id: 6,
      image:
        whatsNews6,
      title:
        "Science Discovery: Researchers find breakthrough in medical research.",
      author: "David",
      time: "15 minutes ago",
    },
  ];

export { navLinks, newsCards };