import { useLoaderData, useSearchParams } from "react-router-dom";
import ProvinceIcon from "../public/icon/map.png";
import TownIcon from "../public/icon/town.png";
import DistrictIcon from "../public/icon/region.png";
import ResetIcon from "../public/icon/reset.png";
import GlobeIcon from "../public/icon/globe.png";

export default function RegionPage() {
  const data = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const provinces = data.provinces;
  const regencies = data.regencies.filter(
    (r: { province_id: number }) => r.province_id === Number(provinceId)
  );
  const districts = data.districts.filter(
    (d: { regency_id: number }) => d.regency_id === Number(regencyId)
  );

  const selectedProvince = provinces.find(
    (p: { id: number }) => p.id === Number(provinceId)
  );
  const selectedRegency = data.regencies.find(
    (r: { id: number }) => r.id === Number(regencyId)
  );
  const selectedDistrict = data.districts.find(
    (d: { id: number }) => d.id === Number(districtId)
  );

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (!value) params.delete(key);
    else params.set(key, value);

    if (key === "province") {
      params.delete("regency");
      params.delete("district");
    }

    if (key === "regency") {
      params.delete("district");
    }

    setSearchParams(params);
  };

  const resetFilter = () => setSearchParams({});

  return (
    <div className="min-h-screen flex bg-gray-50 w-screen flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="min-w-80 max-w-96 p-6 bg-gray-50 border-r border-gray-200 space-y-10">
        <div className="flex flex-row w-full items-center justify-center gap-3 pb-10">
          <div className="p-2 bg-blue-100 rounded-full">
            <img src={GlobeIcon} width={16} />
          </div>
          <p className="font-bold text-lg">Frontend Assessment</p>
        </div>
        <h2 className="font-semibold text-xs tracking-widest text-gray-400">
          FILTER WILAYAH
        </h2>

        <div className="flex flex-col w-full gap-2">
          <p className="text-sm font-bold text-gray-500">PROVINSI</p>
          <div className="flex flex-row gap-2 p-4 border rounded-xl">
            <img src={ProvinceIcon} width={16} />
            <select
              name="province"
              value={provinceId || ""}
              onChange={(e) => updateParam("province", e.target.value)}
              className="w-full text-sm font-bold"
            >
              <option value="">Pilih Provinsi</option>
              {provinces.map((p: { id: number; name: string }) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col w-full gap-2">
          <p className="text-sm font-bold text-gray-500">KOTA/KABUPATEN</p>
          <div
            className={`flex flex-row gap-2 p-4 border rounded-xl transition ${
              !provinceId
                ? "bg-gray-100 border-gray-200"
                : "bg-white border-gray-300"
            }`}
          >
            <img
              src={TownIcon}
              width={16}
              className={!provinceId ? "opacity-40" : ""}
            />

            <select
              name="regency"
              value={regencyId || ""}
              onChange={(e) => updateParam("regency", e.target.value)}
              disabled={!provinceId}
              className="w-full text-sm font-bold bg-transparent disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              <option value="">Pilih Kota/Kabupaten</option>
              {regencies.map((r: { id: number; name: string }) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col w-full gap-2">
          <p className="text-sm font-bold text-gray-500">KECAMATAN</p>
          <div
            className={`flex flex-row gap-2 p-4 border rounded-xl transition ${
              !regencyId
                ? "bg-gray-100 border-gray-200"
                : "bg-white border-gray-300"
            }`}
          >
            <img
              src={DistrictIcon}
              width={16}
              className={!regencyId ? "opacity-40" : ""}
            />

            <select
              name="district"
              value={districtId || ""}
              onChange={(e) => updateParam("district", e.target.value)}
              disabled={!regencyId}
              className="w-full text-sm font-bold bg-transparent disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              <option value="">Pilih Kecamatan</option>
              {districts.map((d: { id: number; name: string }) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          role="button"
          onClick={resetFilter}
          className="w-full flex flex-row gap-2 items-center justify-center border py-3 rounded-xl hover:border-blue-500 font-semibold hover:bg-gray-200"
        >
          <img src={ResetIcon} width={16} />
          Reset
        </div>
      </aside>

      {/* Content */}
      <div className="flex flex-col w-full">
        <div className="breadcrumb text-sm text-gray-400 mb-8 flex gap-2 bg-white p-6 font-semibold border-b border-gray-200">
          {selectedProvince && (
            <>
              <span>Indonesia</span>
              <span>&gt;</span>
              <span
                className={
                  !selectedRegency && !selectedDistrict
                    ? "text-blue-400 font-medium"
                    : ""
                }
              >
                {selectedProvince.name}
              </span>
            </>
          )}

          {selectedRegency && (
            <>
              <span>&gt;</span>
              <span
                className={!selectedDistrict ? "text-blue-400 font-medium" : ""}
              >
                {selectedRegency.name}
              </span>
            </>
          )}

          {selectedDistrict && (
            <>
              <span>&gt;</span>
              <span className="text-blue-400 font-medium">
                {selectedDistrict.name}
              </span>
            </>
          )}
        </div>
        <div className="flex-1 p-10">
          <main className="space-y-20 text-center">
            {selectedProvince && (
              <div className="space-y-2 text-center">
                <p className="text-xs text-blue-400 uppercase">Provinsi</p>
                <h1 className="text-4xl font-bold">{selectedProvince.name}</h1>
              </div>
            )}

            {selectedRegency && (
              <div className="space-y-2 text-center">
                <p className="text-xs text-blue-400 uppercase">
                  Kota/Kabupaten
                </p>
                <h2 className="text-4xl font-bold">{selectedRegency.name}</h2>
              </div>
            )}

            {selectedDistrict && (
              <div className="space-y-2 text-center">
                <p className="text-xs text-blue-400 uppercase">Kecamatan</p>
                <h3 className="text-4xl font-bold">{selectedDistrict.name}</h3>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
