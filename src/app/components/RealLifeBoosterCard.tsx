import React from 'react'
import Image from "next/image";
import boosts from "@/templateForBoosts.json";
import Link from "next/link";

const RealLifeBoosterCard = () => {
  return (
    <>
      <div className="text-center my-6 mx-2 py-10">
        <h1 className="text-3xl md:text-5xl font-oxanium mb-4">Your <b>Road Map</b> to Startup Success</h1>
        <p className="text-[#e4e4e4] text-1xl md:text-2xl font-oxanium ">  Build smarter, launch faster, and skip the costly startup pitfalls. <br />Avoid the mistakes 90% of startups make.</p>
      </div>

      <div className="flex flex-col mx-2 justify-center text-[1rem] md:text-1xl lg:text-2xl md:w-[80%] text-center font-oxanium">
        {boosts.map((boost, boostIndex) => (
          <div key={boostIndex}>
            <h2 className="text-3xl md:text-5xl my-7 text-center ">{boost.category}</h2>
            <p className='text-sm md:text-base lg:text-lg'>{boost.categoryText}</p>
            <ul className="justify-center flex flex-wrap p-2 gap-4">
              {boost.examples.map((example, exampleIndex) => (
                <li key={`${boostIndex}-${exampleIndex}`} className="shrink-1 mx-7 my-5 text-center inline-block  md:max-w-[25%]">
                  <div className="bg-[#0000001a] shadow-lg rounded-lg p-8 md:p-10 hover:scale-104 hover:rotate-2 transition duration-100 ease-in-out">
                    <Link href={example.link} target="blank" className="items-center justify-center flex flex-col text-center">
                      <Image src={example.img} className="shrink-1" width={125} height={125} alt={`Book cover - ${example.title}`} />
                      <h3 className="text-md m-3">{example.title}</h3>
                      <p className="text-sm max-w-fit break-words">{example.description}</p>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className='mt-6 pt-10 text-sm text-center text-[#e4e4e4]'><i>Disclosure: Some of the links to books on this page are affiliate links. This means that if you click and make a purchase, we may earn a small commission at no extra cost to you. Thank you for supporting our work!</i></p>
    </>
  )
}

export default RealLifeBoosterCard

