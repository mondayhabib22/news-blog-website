import axios from "axios";
import { useEffect, useState } from "react";

function Article() {
  const [articleData, setArticleData] = useState([]);

  useEffect(() => {
    const fetchArticleData = async () => {
      const response = await axios.get(
        "https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=6bc835ee32404abfa054b4e8b8d6e74b",
      );
      setArticleData(response.data.articles);
      console.log(response.data.articles);
    };
    fetchArticleData();
  }, []);

  return articleData.map((article) => (
    <article className="w-full h-full gap-4 rounded-lg">
      <div className="h-[299px] flex grow-0 md:w-full shrink-0 md:h-[217px]">
        <img
          src={article.urlToImage}
          alt=""
          className="w-full h-full object-cover rounded-md"
        />
      </div>
      <div className="w-full flex flex-col justify-between">
        <div className="space-y-1">
          <h3 className="text-[24px] font-bold leading-7 m-[12px_0] text-[#051441]">
            {article.title}
          </h3>
          <p className="text-[16px] leading-6">{article.description}</p>
          <a
            href={article.url}
            className="text-blue-500 hover:underline"
            target="blank"
          >
            Read more
          </a>
        </div>
      </div>
    </article>
  ));
}

export default Article;
