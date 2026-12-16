import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

const MeetAlumni = () => {
  return (
    <div className="mt-12 flex justify-center pb-12">
      <Link
        href="/alumni"
        className="group flex items-center gap-2 text-lg text-ula-blue-primary"
      >
        Meet our Alumni
        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
};

export default MeetAlumni;
