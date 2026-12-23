import ubigeo from "../data/peruUbigeo.json";
import { TrainerProfile } from "../types/trainer";
import { AppColors } from "../../../shared/types/theme";
import ReviewRow from "./ReviewRow";

type Location = Pick<TrainerProfile, "department" | "province" | "district">;

const LocationRows = ({ location, colors }: { location: Location; colors: AppColors }) => (
  <>
    <ReviewRow label="Department" value={ubigeo.departments.find((item) => item.code === location.department)?.name ?? location.department} colors={colors} />
    <ReviewRow label="Province" value={ubigeo.provinces.find((item) => item.code === location.province)?.name ?? location.province} colors={colors} />
    <ReviewRow label="District" value={ubigeo.districts.find((item) => item.code === location.district)?.name ?? location.district} colors={colors} />
  </>
);

export default LocationRows;
