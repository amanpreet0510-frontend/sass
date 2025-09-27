import React from "react";
import Image from "next/image";
import headerData from "../data/header.json";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <div className="container header">
        <div>
          <Image
            src={headerData.header.logo.src}
            alt={headerData.header.logo.alt}
            height={35}
            width={219}
          />
        </div>
        <div className="header__right">
        <div className="header__right__navlinks">
          {headerData.header.navLinks.map((item, index) => (
            <div key={index}>
              <ul>
                <li key={index}>{item.label}</li>
              </ul>
            </div>
          ))}
        </div>
        <div className="header__right__buttons">    
              <Link className="mt-[5px]" href={headerData.header.link.url}>{headerData.header.link.src}</Link>
              <button>{headerData.header.button}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
