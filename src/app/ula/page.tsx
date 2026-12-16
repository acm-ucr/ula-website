import ULAs from "@/components/ula/OurULAS";
import MeetULAs from "@/components/ula/MeetULAS";
import OurAlum from "@/components/ula/OurAlum";

const ULA = () => {
  return (
    <div className="flex flex-col gap-2">
      <div>
        <MeetULAs />
        <ULAs />
        <OurAlum />
      </div>
    </div>
  );
};

export default ULA;
