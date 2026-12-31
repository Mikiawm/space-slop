#include <raylib.h>
#include <nlohmann/json.hpp>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>

int main(int argc, char** argv) try {
    const auto path = std::filesystem::path(GetApplicationDirectory()) / "window.json";
    std::ifstream file(path);
    if (!file) throw std::runtime_error("Cannot open " + path.string());
    const auto config = nlohmann::json::parse(file);
    const auto title = config.at("title").get<std::string>();
    const auto number = [&](const char* key, int limit) {
        const auto& value = config.at(key);
        if (!value.is_number_integer() || value < 1 || value > limit)
            throw std::runtime_error(std::string("Invalid setting: ") + key);
        return value.get<int>();
    };
    const int width = number("width", 16384);
    const int height = number("height", 16384);
    const int fps = number("fps", 1000);
    if (argc == 2 && std::string(argv[1]) == "--check") return 0;

    InitWindow(width, height, title.c_str());
    if (!IsWindowReady()) return 1;
    SetTargetFPS(fps);
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(Color{247, 241, 232, 255});
        DrawText(title.c_str(), (width - MeasureText(title.c_str(), 40)) / 2,
                 height / 2 - 20, 40, BLACK);
        EndDrawing();
    }
    CloseWindow();
    return 0;
} catch (const std::exception& error) {
    std::cerr << "Space Slop: " << error.what() << '\n';
    return 1;
}
