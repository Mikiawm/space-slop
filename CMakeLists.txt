cmake_minimum_required(VERSION 3.20)
project(space_slop VERSION 0.1.0 LANGUAGES CXX)

find_package(raylib CONFIG REQUIRED)
find_package(nlohmann_json 3.11 QUIET CONFIG)
if(NOT nlohmann_json_FOUND)
    include(FetchContent)
    FetchContent_Declare(nlohmann_json
        GIT_REPOSITORY https://github.com/nlohmann/json.git
        GIT_TAG v3.11.3
        GIT_SHALLOW TRUE)
    FetchContent_MakeAvailable(nlohmann_json)
endif()

add_executable(space-slop src/main.cpp)
set_target_properties(space-slop PROPERTIES CXX_STANDARD 17 CXX_STANDARD_REQUIRED YES CXX_EXTENSIONS NO)
target_link_libraries(space-slop PRIVATE raylib nlohmann_json::nlohmann_json)
configure_file(data/window.json window.json COPYONLY)

enable_testing()
add_test(NAME window_config COMMAND space-slop --check)
