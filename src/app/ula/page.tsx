import ULAs from "@/components/ula/OurULAS";
import MeetULAs from "@/components/ula/MeetULAS";
import AlumniMapping from "@/components/alumni/OurAlumni";
import MeetAlumni from "@/components/alumni/MeetAlumni";

const ULA = () => {
  return (
    <div className="flex flex-col gap-2">
      <div>
        <MeetULAs />
        <ULAs />
      </div>

      <div>
        <MeetAlumni />
        <AlumniMapping />
      </div>
    </div>
  );
};

export default ULA;
