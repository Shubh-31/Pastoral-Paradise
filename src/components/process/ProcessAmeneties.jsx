import { AmenetiesType } from "@/data/Amenities";
import { useAppStore } from "@/store/store";

const ProcessAmeneties = () => {
  const { amenities, setAmenities } = useAppStore();

  const toggleAmenity = (id) => {
    const updated = [...amenities];
    updated[0] = {
      ...updated[0],
      [id]: !updated[0]?.[id],
    };
    setAmenities(updated);
  };

  return (
    <div className="flex justify-center px-4 sm:px-6 mt-10 md:mt-0">
      <div className="w-full max-w-6xl flex flex-col gap-6">
        {/* Header */}
        <div className="space-y-2">
          <h2 className="font-semibold text-3xl md:text-4xl">
            Tell guests what your place has to offer
          </h2>
          <p className="text-gray-600 text-lg">
            Select the amenities you provide so guests know what to expect
            during their stay.
          </p>
        </div>

        {/* Amenities List */}
        <div className="flex flex-col gap-8 max-h-[60vh] overflow-auto no-scrollbar pr-1">
          {AmenetiesType.map(({ type, data }) => (
            <section key={type} className="space-y-4">
              {/* Section Titles */}
              {type === "advanced" && (
                <h3 className="text-xl font-semibold">🌟 Standout amenities</h3>
              )}
              {type === "safety" && (
                <h3 className="text-xl font-semibold">🛟 Safety items</h3>
              )}

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {data.map(({ name, svgPath, imgSrc, id }) => {
                  const isSelected = amenities[0]?.[id];

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleAmenity(id)}
                      className={`group relative flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200
                        ${
                          isSelected
                            ? "border-gray-900 bg-slate-100 shadow-sm"
                            : "border-gray-300 hover:border-gray-900 hover:shadow-sm"
                        }
                      `}
                    >
                      {/* Icon */}
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-lg
                          ${
                            isSelected
                              ? "bg-white"
                              : "bg-gray-100 group-hover:bg-gray-200"
                          }
                        `}
                      >
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={name}
                            className="w-24 h-24 object-cover"
                          />
                        ) : (
                          <span className="w-7 h-7">{svgPath}</span>
                        )}
                      </div>

                      {/* Label */}
                      <span className="text-sm font-medium text-gray-900">
                        {name}
                      </span>

                      {/* Selected Indicator */}
                      {isSelected && (
                        <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-gray-900" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProcessAmeneties;
