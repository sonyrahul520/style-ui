import { useState } from 'react';
import { Check } from "@deemlol/next-icons";

interface Measurements {
  chest: string;
  waist: string;
  hip: string;
  length: string;
}

interface FitResult {
  measurement: string;
  fit: 'Great fit' | 'Good fit' | 'Fair fit';
  percentage: number;
  color: string;
}

export function Form() {
  const [measurements, setMeasurements] = useState<Measurements>({
    chest: '',
    waist: '',
    hip: '',
    length: '',
  });
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState('breakdown');

  const handleInputChange = (field: keyof Measurements, value: string) => {
    setMeasurements((prev) => ({ ...prev, [field]: value }));
  };

  const calculateFit = () => {
    if (measurements.chest && measurements.waist && measurements.hip && measurements.length) {
      setShowResults(true);
    }
  };

  const getFitResults = (): FitResult[] => {
    const chest = parseFloat(measurements.chest);
    const waist = parseFloat(measurements.waist);
    const hip = parseFloat(measurements.hip);
    const length = parseFloat(measurements.length);

    return [
      {
        measurement: 'Chest',
        fit: chest > 36 && chest < 42 ? 'Great fit' : 'Good fit',
        percentage: chest > 36 && chest < 42 ? 95 : 80,
        color: chest > 36 && chest < 42 ? '#10b981' : '#84cc16',
      },
      {
        measurement: 'Waist',
        fit: waist > 30 && waist < 36 ? 'Great fit' : 'Good fit',
        percentage: waist > 30 && waist < 36 ? 95 : 80,
        color: waist > 30 && waist < 36 ? '#10b981' : '#84cc16',
      },
      {
        measurement: 'Hip',
        fit: hip > 38 && hip < 44 ? 'Great fit' : 'Good fit',
        percentage: hip > 38 && hip < 44 ? 95 : 75,
        color: hip > 38 && hip < 44 ? '#10b981' : '#84cc16',
      },
      {
        measurement: 'Length',
        fit: length > 28 && length < 34 ? 'Great fit' : 'Good fit',
        percentage: length > 28 && length < 34 ? 95 : 75,
        color: length > 28 && length < 34 ? '#10b981' : '#84cc16',
      },
    ];
  };

  const calculateOverallScore = () => {
    const results = getFitResults();
    const average = results.reduce((sum, result) => sum + result.percentage, 0) / results.length;
    return Math.round(average);
  };

  const matchedBuyers = [
    { initials: 'SC', color: '#8b5cf6' },
    { initials: 'KL', color: '#3b82f6' },
    { initials: 'PB', color: '#ec4899' },
    { initials: 'MT', color: '#f97316' },
  ];

  return (
    <div className="w-full  mx-auto">
      {!showResults ? (
        <div className="">
          <p className="text-gray-600 text-left px-2 mb-8 mt-4">
            Enter your body measurements in inches to get personalized fit recommendations
          </p>

          <div className="space-y-8 px-2">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Chest
                </label>
                <span className="text-lg font-semibold text-gray-900">
                  {measurements.chest || '0'}"
                </span>
              </div>
              <input
                type="range"
                min="28"
                max="50"
                value={measurements.chest || '0'}
                onChange={(e) => handleInputChange('chest', e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>28"</span>
                <span>50"</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Waist
                </label>
                <span className="text-lg font-semibold text-gray-900">
                  {measurements.waist || '0'}"
                </span>
              </div>
              <input
                type="range"
                min="24"
                max="44"
                value={measurements.waist || '0'}
                onChange={(e) => handleInputChange('waist', e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>24"</span>
                <span>44"</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Hip
                </label>
                <span className="text-lg font-semibold text-gray-900">
                  {measurements.hip || '0'}"
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="52"
                value={measurements.hip || '0'}
                onChange={(e) => handleInputChange('hip', e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>30"</span>
                <span>52"</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Length
                </label>
                <span className="text-lg font-semibold text-gray-900">
                  {measurements.length || '0'}"
                </span>
              </div>
              <input
                type="range"
                min="26"
                max="38"
                value={measurements.length || '0'}
                onChange={(e) => handleInputChange('length', e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>26"</span>
                <span>38"</span>
              </div>
            </div>
          </div>

          <button
            onClick={calculateFit}
            disabled={measurements.chest === '' || measurements.waist === '' || measurements.hip === '' || measurements.length === '' ||
                     measurements.chest === '0' || measurements.waist === '0' || measurements.hip === '0' || measurements.length === '0'}
            className="w-full mt-8 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Generate Fit Confidence
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-between mb-6 pb-4 border-b">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Fit confidence score</h3>
                <p className="text-sm text-gray-600">Based on your saved measurements</p>
              </div>
            </div>
            <div className="text-3xl font-bold text-green-600">{calculateOverallScore()}%</div>
          </div>

          <div className="flex gap-6 mb-6 border-b">
            <button
              onClick={() => setActiveTab('breakdown')}
              className={`pb-3 px-1 font-medium ${
                activeTab === 'breakdown'
                  ? 'border-b-2 border-black text-black'
                  : 'text-gray-500'
              }`}
            >
              Fit breakdown
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 px-1 font-medium ${
                activeTab === 'reviews'
                  ? 'border-b-2 border-black text-black'
                  : 'text-gray-500'
              }`}
            >
              Buyer reviews
            </button>
            <button
              onClick={() => setActiveTab('sizes')}
              className={`pb-3 px-1 font-medium ${
                activeTab === 'sizes'
                  ? 'border-b-2 border-black text-black'
                  : 'text-gray-500'
              }`}
            >
              Compare sizes
            </button>
          </div>

          {activeTab === 'breakdown' && (
            <div className="space-y-6">
              {getFitResults().map((result) => (
                <div key={result.measurement}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {result.measurement}
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: result.color }}
                    >
                      {result.fit}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${result.percentage}%`,
                        backgroundColor: result.color,
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="mt-8 pt-6 border-t">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {matchedBuyers.map((buyer) => (
                      <div
                        key={buyer.initials}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white"
                        style={{ backgroundColor: buyer.color }}
                      >
                        {buyer.initials}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-700">
                    Matched to 47 buyers with similar measurements
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="py-8 text-center text-gray-500">
              <p>Buyer reviews will be displayed here</p>
            </div>
          )}

          {activeTab === 'sizes' && (
            <div className="py-8 text-center text-gray-500">
              <p>Size comparison will be displayed here</p>
            </div>
          )}

          <button
            onClick={() => setShowResults(false)}
            className="w-full mt-6 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Edit Measurements
          </button>
        </div>
      )}
    </div>
  );
}

// const Form = () => {
//     return(
//         <div className="w-full h-100 text-left p-2 text-wrap ">
//            <p className="text-sm">Enter your body measurements in inches to get fit recommendations</p>
//            <div>

//            </div>
//         </div>
//     );
// }

export default Form;