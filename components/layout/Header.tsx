import { alx, caseMinimal, magnifier } from "@/constants";
import Image from "next/image";

const Header: React.FC = () => {
  return (
    <header>
      <div className="bg-[#34967C]">
        <div className=" flex items-center w-fit space-x-20 mx-auto gap-5">
          <Image
            src={caseMinimal}
            alt="case minimal"
            className="text-blue-200"
          />
          <p>Overseas trip? Get the latest information on travel guides</p>
          <button>More Info</button>
        </div>
      </div>

      <div className="flex justify-between">
        <Image src={alx} alt="alx logo" />
        <div className="grid gap-10">
          <div className="flex flex-col">
            <label htmlFor="location">location</label>
            <input
              type="text"
              placeholder="search for destination"
              id="location"
              name="location"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="checkin">Check in</label>
            <input
              type="date"
              placeholder="Add date"
              id="checkin"
              name="checkin"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="checkout">Check out</label>
            <input
              type="date"
              placeholder="Add date"
              id="checkout"
              name="checkout"
            />
          </div>

          <button>
            <Image src={magnifier} alt="manifier" />
          </button>
        </div>
        <div className="">
          <button>Sign in</button>
          <button>Sign up</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
