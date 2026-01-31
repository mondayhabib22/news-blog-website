import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroPage from "../components/HeroPage";
import WhatsNew from "../components/WhatsNew";
import Video from "../components/Video";

const Home = () => {
  return (
    <>
      <Header />
      {/* Hero Section */}
      <HeroPage />
      {/* What's New Section */}
      <WhatsNew />

      {/* <div>
        <img
          className="p-4"
          src="./news-master/assets/img/gallery/body_card1.png"
          alt=""
        />
      </div> */}

      {/* <!-- VIDEO --> */}
      <Video />
      {/* <div className="flex gap-5 px-15 mt-10">
        <div>
          <img src="./news-master/assets/img/gallery/weekly2News2.png" alt="" />

          <h4 className="text-blue-800">
            What to Expect From Detty December 2025
          </h4>
          <p className="text-gray-500 text-xs">4 November 2025</p>
        </div>

        <div>
          <img src="./news-master/assets/img/gallery/weekly2News3.png" alt="" />

          <h4 className="text-blue-800">
            What to Expect From Detty December 2025
          </h4>
          <p className="text-gray-500 text-xs">4 November 2025</p>
        </div>

        <div>
          <img src="./news-master/assets/img/gallery/weekly2News2.png" alt="" />

          <h4 className="text-blue-800">
            What to Expect From Detty December 2025
          </h4>
          <p className="text-gray-500 text-xs">4 November 2025</p>
        </div>
      </div> */}

      {/* <!-- DOWN PART BANNER --> */}

      {/* <div className="mt-30 px-20">
        <img src="./news-master/assets/img/gallery/body_card3.png" alt="" />
      </div> */}

      {/* <!-- FOOTER --> */}

      <Footer />
    </>
  );
};

export default Home;
