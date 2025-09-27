import Header from "@/components/Header";
import homeData from "../data/home.json";


export default function Home() {
  return (
    <>
    <div className="home">
      <div className="bg-container">
        {homeData.images.map((item, index) => (
          <div 
            key={index}
            className={`bg-image ${item.class}`}
            style={{ backgroundImage: `url(${item.src})` }}
            title={item.alt}
          />
        ))}
      </div>
      <Header/>
    </div>
    </>
  );
}
