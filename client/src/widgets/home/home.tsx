// Home.tsx

import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import styles from "./style.module.css";

interface MoneyData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface NewsItem {
  authors: string[];
  banner_image: string;
  overall_sentiment_label: string;
  overall_sentiment_score: number;
  source: string;
  time_published: string;
  title: string;
  summary: string;
  url: string;
}

export default function Home() {
  const [data, setData] = useState<MoneyData[]>([]);
  const [newsFeed, setNewsFeed] = useState<NewsItem[]>([]);
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 5; // Кол-во новостей одновременно

  const getNews = async () => {
    const { data } = await axios.get(
      "https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=AAPL&apikey=2ZGXIQFTUHBSUI80"
    );
    if (data.feed) {
      setNewsFeed(data.feed);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  const getMoney = async () => {
    const { data } = await axios.get(
      "https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=IBM&interval=5min&apikey=2ZGXIQFTUHBSUI80"
    );

    const timeSeries = data["Time Series (5min)"];
    if (timeSeries) {
      const chartData = Object.keys(timeSeries)
        .map((time) => ({
          time,
          open: parseFloat(timeSeries[time]["1. open"]),
          high: parseFloat(timeSeries[time]["2. high"]),
          low: parseFloat(timeSeries[time]["3. low"]),
          close: parseFloat(timeSeries[time]["4. close"]),
          volume: parseInt(timeSeries[time]["5. volume"], 10),
        }))
        .reverse();

      setData(chartData);
    }
  };

  useEffect(() => {
    getMoney();
  }, []);

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev - visibleCount < 0
        ? newsFeed.length - visibleCount
        : prev - visibleCount
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= newsFeed.length ? 0 : prev + visibleCount
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNext();
    }, 10000); // Автопрокрутка каждые 10 секунд

    return () => clearInterval(intervalId);
  }, [newsFeed]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [newsFeed]);

  return (
    <div className={styles.container}>
      <h2>IBM Intraday Prices (5 min interval)</h2>
      <LineChart width={800} height={400} data={data}>
        <CartesianGrid stroke="#ccc" />
        <XAxis
          dataKey="time"
          tickFormatter={(timeStr) => timeStr.slice(11, 16)}
        />
        <YAxis domain={["auto", "auto"]} />
        <Tooltip />
        <Line type="monotone" dataKey="close" stroke="#8884d8" dot={false} />
        <Line type="monotone" dataKey="open" stroke="#82ca9d" dot={false} />
      </LineChart>

      <h2 className={styles.newsTitle}>Новости по AAPL</h2>
      <div className={styles.newsCarousel}>
        <button
          className={styles.arrowButton}
          onClick={handlePrev}
          aria-label="previous news"
        >
          &#8592;
        </button>

        <div className={styles.newsList}>
          {newsFeed
            .slice(startIndex, startIndex + visibleCount)
            .map((item, index) => (
              <div key={index} className={styles.newsItem}>
                <img
                  src={item.banner_image}
                  alt={item.title}
                  className={styles.newsImage}
                />
                <div className={styles.newsContent}>
                  <h3 className={styles.newsTitleItem}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.newsLink}
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className={styles.newsSummary}>{item.summary}</p>
                  <p className={styles.newsDate}>
                    {new Date(
                      item.time_published.slice(0, 4) +
                        "-" +
                        item.time_published.slice(4, 6) +
                        "-" +
                        item.time_published.slice(6, 8) +
                        "T" +
                        item.time_published.slice(9, 11) +
                        ":" +
                        item.time_published.slice(11, 13) +
                        ":" +
                        item.time_published.slice(13, 15)
                    ).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
        </div>

        <button
          className={styles.arrowButton}
          onClick={handleNext}
          aria-label="next news"
        >
          &#8594;
        </button>
      </div>
    </div>
  );
}
