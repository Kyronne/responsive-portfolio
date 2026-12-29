import React from "react";
import {
  CalendarDaysIcon,
  MapPinIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/solid";
import { PageInfo } from "../typings";

type Props = {
  pageInfo: PageInfo;
};

function ContactMe({ pageInfo }: Props) {
  return (
    <div className="h-fit min-h-screen flex relative flex-col text-center md:flex-row px-10 justify-evenly mx-auto items-center">
      <h3 className="absolute top-0 uppercase tracking-[15px] text-gray-500 text-2xl">
        Contact
      </h3>
      <div className="flex flex-col space-y-10">
        <h4 className="text-2xl font-semibold text-center break-normal">
          Here&apos;s how to reach me.
        </h4>

        <div className="space-y-10">
          <div className="flex items-center space-x-5 justify-center">
            <ChatBubbleLeftRightIcon className="text-[#D7D1D1] h-7 w-7 animate-pulse" />
            <p className="text-xl">
              <a
                href={pageInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-blue-600 hover:text-blue-700"
              >
                Connect or message me on LinkedIn
              </a>
            </p>
          </div>
          <div className="flex items-center space-x-5 justify-center">
            <MapPinIcon className="text-[#D7D1D1] h-7 w-7 animate-pulse" />
            <p className="text-xl">{pageInfo.address}</p>
          </div>
          <div className="flex items-center space-x-5 justify-center">
            <CalendarDaysIcon className="text-[#D7D1D1] h-7 w-7 animate-pulse" />
            <p className="text-xl">
              <a
                href={pageInfo.calendly}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a meeting
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactMe;
