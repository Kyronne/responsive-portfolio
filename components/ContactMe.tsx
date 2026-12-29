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
    <div className="py-24 px-6 max-w-3xl mx-auto flex flex-col items-center gap-10">
      <h3 className="uppercase tracking-[0.45em] text-slate-500 text-xl sm:text-2xl font-medium">
        Contact
      </h3>

      <div className="w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-12 flex flex-col items-center gap-8 text-center">
        <div className="space-y-2">
          <h4 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Let&apos;s connect
          </h4>
          <p className="text-sm md:text-base text-slate-500">
            The best way to reach me is via LinkedIn or by booking a quick chat.
          </p>
        </div>

        <a
          href={pageInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-teal-600 text-white text-sm font-semibold tracking-wide shadow-sm hover:bg-teal-700 transition-colors"
        >
          <ChatBubbleLeftRightIcon className="h-5 w-5" />
          <span>Connect or Message on LinkedIn</span>
        </a>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2 text-slate-600">
          <div className="flex items-center gap-2.5">
            <MapPinIcon className="text-teal-600 h-5 w-5" />
            <span className="text-sm md:text-base font-medium">
              {pageInfo.address}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <CalendarDaysIcon className="text-teal-600 h-5 w-5" />
            <a
              href={pageInfo.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm md:text-base font-medium hover:text-teal-700 underline underline-offset-4 decoration-slate-300 hover:decoration-teal-500 transition-colors"
            >
              Book a meeting
            </a>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        &copy; {new Date().getFullYear()} {pageInfo.name}
      </p>
    </div>
  );
}

export default ContactMe;
