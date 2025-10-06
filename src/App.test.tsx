import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GetWeatherByCity } from "./components/GetWeatherByCity";
import { isWeatherError } from "./types/types";
import { GET_WEATHER_VIA_CITY } from "./services/weatherService";

jest.mock("./services/WeatherService", () => ({
  GET_WEATHER_VIA_CITY: jest.fn(),
}));

jest.mock("./types/types", () => ({
  isWeatherError: jest.fn(),
}));

const MOCK_SUCCESS_DATA = {
  name: "TestCity",
  cod: 200,
  main: {
    temp: 300,
    feels_like: 301,
    temp_min: 299,
    temp_max: 301,
    pressure: 1018,
    humidity: 65,
    sea_level: 1018,
    grnd_level: 994,
  },
  weather: [
    { id: 803, main: "Clouds", description: "broken clouds", icon: "04d" },
  ],
  visibility: 10000,
  wind: { speed: 5.14, deg: 100, gust: 9.77 },
  clouds: { all: 75 },
  dt: 1759694748,
  sys: {
    type: 1,
    id: 3436,
    country: "US",
    sunrise: 1759664664,
    sunset: 1759706785,
  },
  timezone: -18000,
  id: 4049979,
} as any;

const MOCK_ERROR_DATA = {
  cod: "404",
  message: "city not found",
};

describe("GetWeatherByCity", () => {
  const mockOnDataRetrieved = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (isWeatherError as unknown as jest.Mock).mockImplementation((data) => {
      return (data as any).cod !== 200;
    });
  });

  it("renders the form elements successfully", async () => {
    render(<GetWeatherByCity onDataRetrieved={mockOnDataRetrieved} />);

    expect(screen.getByPlaceholderText(/enter city/i)).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /get weather/i })
    ).toBeInTheDocument();
  });

  it("updates city input value on change", async () => {
    render(<GetWeatherByCity onDataRetrieved={mockOnDataRetrieved} />);
    const cityInput = screen.getByPlaceholderText(/enter city/i);

    await userEvent.type(cityInput, "London");

    expect(cityInput).toHaveValue("London");
  });

  it("calls the service and updates parent state on successful submission", async () => {
    // Arrange
    (GET_WEATHER_VIA_CITY as jest.Mock).mockResolvedValue(MOCK_SUCCESS_DATA);
    (isWeatherError as unknown as jest.Mock).mockReturnValue(false);
    render(<GetWeatherByCity onDataRetrieved={mockOnDataRetrieved} />);

    const cityInput = screen.getByPlaceholderText(/enter city/i);
    const countrySelect = screen.getByRole("combobox");
    const submitButton = screen.getByRole("button", { name: /get weather/i });

    await userEvent.type(cityInput, "Paris");
    fireEvent.change(countrySelect, { target: { value: "US" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(GET_WEATHER_VIA_CITY).toHaveBeenCalledWith("Paris", "US");
      expect(mockOnDataRetrieved).toHaveBeenCalledWith(MOCK_SUCCESS_DATA);
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    });
  });

  it("displays error message and clears data state on failed submission", async () => {
    // Arrange
    (GET_WEATHER_VIA_CITY as jest.Mock).mockResolvedValue(MOCK_ERROR_DATA);
    (isWeatherError as unknown as jest.Mock).mockReturnValue(true);

    render(<GetWeatherByCity onDataRetrieved={mockOnDataRetrieved} />);

    const cityInput = screen.getByPlaceholderText(/enter city/i);
    const submitButton = screen.getByRole("button", { name: /get weather/i });

    await userEvent.type(cityInput, "InvalidCity");
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnDataRetrieved).toHaveBeenCalledWith(null);

      expect(
        screen.getByText(
          `Error ${MOCK_ERROR_DATA.cod}: ${MOCK_ERROR_DATA.message}`
        )
      ).toBeInTheDocument();
    });
  });
});
