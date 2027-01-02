// Static content for the Toolbox page: tools/technologies grouped by
// category, plus a curated `topSkills` list used by SkillsSummaryCard.
import pythonLogo from "../assets/icons/programming/python.png"
import javascriptLogo from "../assets/icons/programming/javascript.png"
import cLogo from "../assets/icons/programming/c.png"
import cppLogo from "../assets/icons/programming/cpp.png"
import javaLogo from "../assets/icons/programming/java.png"
import csharpLogo from "../assets/icons/programming/csharp.png"
import typescriptLogo from "../assets/icons/programming/typescript.png"
import powershellLogo from "../assets/icons/programming/powershell.png"
import bashLogo from "../assets/icons/programming/bash.png"

import numpyLogo from "../assets/icons/ml/NumPy.png"
import pandasLogo from "../assets/icons/ml/Pandas.png"
import matplotlibLogo from "../assets/icons/ml/Matplotlib.png"
import opencvLogo from "../assets/icons/ml/opencv.png"
import mediapipeLogo from "../assets/icons/ml/mediapipe.png"
import tensorflowLogo from "../assets/icons/ml/TensorFlow.png"
import pytorchLogo from "../assets/icons/ml/PyTorch.png"
import scikitleanLogo from "../assets/icons/ml/scikit-learn.png"
import colabLogo from "../assets/icons/ml/colab.png"
import onnxLogo from "../assets/icons/ml/onnx.png"
import yoloLogo from "../assets/icons/ml/yolo.png"
import jupyterLogo from "../assets/icons/ml/jupyter.png"
import fastmcpLogo from "../assets/icons/ml/fastMCP.png"

import arduinoLogo from "../assets/icons/embedded/arduino.png"
import raspberryPiLogo from "../assets/icons/embedded/Raspberry Pi.png"
import esp32Logo from "../assets/icons/embedded/esp32.png"
import rosLogo from "../assets/icons/embedded/ROS.png"
import gazeboLogo from "../assets/icons/embedded/Gazebo.png"
import noderedLogo from "../assets/icons/embedded/nodered.png"
import mqttLogo from "../assets/icons/embedded/mqtt.png"

import vivadoLogo from "../assets/icons/embedded/vivado.png"
import vhdlLogo from "../assets/icons/embedded/vhdl.png"
import verilogLogo from "../assets/icons/embedded/verilog.png"
import basys3Logo from "../assets/icons/embedded/basys3.png"
import cudaLogo from "../assets/icons/embedded/nvidia.png"

import gitLogo from "../assets/icons/devops/Git.png"
import githubLogo from "../assets/icons/devops/GitHub.png"
import githubactionsLogo from "../assets/icons/devops/GitHub Actions.png"
import dockerLogo from "../assets/icons/devops/Docker.png"
import linuxLogo from "../assets/icons/devops/Linux.png"

import htmlLogo from "../assets/icons/frontend/html5.png"
import cssLogo from "../assets/icons/frontend/css3.png"
import streamlitLogo from "../assets/icons/frontend/Streamlit.png"
import pyqtLogo from "../assets/icons/frontend/Qt.png"
import reactLogo from "../assets/icons/frontend/React.png"
import reduxLogo from "../assets/icons/frontend/Redux.png"
import viteLogo from "../assets/icons/frontend/Vite.js.png"
import tailwindLogo from "../assets/icons/frontend/Tailwind CSS.png"

import fastapiLogo from "../assets/icons/backend/FastAPI.png"
import ballerinaLogo from "../assets/icons/backend/Ballerina.png"
import mysqlLogo from "../assets/icons/backend/MySQL.png"
import graphqlLogo from "../assets/icons/backend/GraphQL.png"
import postmanLogo from "../assets/icons/backend/Postman.png"
import restapiLogo from "../assets/icons/backend/restapi.png"

/*
import vscodeLogo from "../assets/icons/ides/vscode.png"
import visualStudioLogo from "../assets/icons/ides/visualstudio.png"
import datagripLogo from "../assets/icons/ides/DataGrip.png"
import cmakeLogo from "../assets/icons/ides/CMake.png"
import windowsLogo from "../assets/icons/ides/Windows 11.png"
import appleLogo from "../assets/icons/ides/Apple.png"
import ubuntuLogo from "../assets/icons/ides/Ubuntu.png"
*/


export const toolboxSections = [
  {
    title: "Top Skills",
    items: [
      {
        name: "Computational Languages",
        items: [
          { name: "Python", icon: pythonLogo },
          { name: "C++", icon: cppLogo },
        ],
      },
      {
        name: "Backend",
        items: [
          { name: "FastAPI", icon: fastapiLogo },
        ],
      },
      {
        name: "Embedded Systems",
        items: [
          { name: "Arduino", icon: arduinoLogo },
          { name: "Raspberry Pi", icon: raspberryPiLogo },
          { name: "ESP32", icon: esp32Logo },
          { name: "ROS", icon: rosLogo },
        ],
      },
      {
        name: "Data Science & AI",
        items: [
          { name: "OpenCV", icon: opencvLogo },
          { name: "MediaPipe", icon: mediapipeLogo },
        ],
      },
      {
        name: "DevOps",
        items: [
          { name: "Git", icon: gitLogo },
          { name: "GitHub", icon: githubLogo },
        ],
      },
    ],
  },

  {
    title: "Computational Languages",
    items: [
      {
        name: "Programming Languages",
        items: [
          { name: "Python", icon: pythonLogo },
          { name: "C++", icon: cppLogo },
          { name: "C", icon: cLogo },
          { name: "Java", icon: javaLogo },
          { name: "C#", icon: csharpLogo },
        ],
      },
      {
        name: "Scripting Languages",
        items: [
          { name: "JavaScript", icon: javascriptLogo },
          { name: "TypeScript", icon: typescriptLogo },
          { name: "PowerShell", icon: powershellLogo },
          { name: "Bash", icon: bashLogo },
        ],
      },
      {
        name: "Digital Design & Hardware Description",
        items: [
          { name: "VHDL", icon: vhdlLogo },
          { name: "Verilog", icon: verilogLogo },
        ],
      },
    ],
  },

  {
    title: "Full-stack Development",
    items: [
      {
        name: "Web Technologies",
        items: [
          { name: "HTML5", icon: htmlLogo },
          { name: "CSS3", icon: cssLogo },
          { name: "React", icon: reactLogo },
          { name: "Tailwind CSS", icon: tailwindLogo },
          { name: "Vite", icon: viteLogo },
          { name: "Redux", icon: reduxLogo },
        ],
      },
      {
        name: "Desktop & Interactive Applications",
        items: [
          { name: "PyQt", icon: pyqtLogo },
          { name: "Streamlit", icon: streamlitLogo },
        ],
      },
      {
        name: "Backend Frameworks",
        items: [
          { name: "FastAPI", icon: fastapiLogo },
          { name: "Ballerina", icon: ballerinaLogo },
        ],
      },
      {
        name: "API Technologies",
        items: [
          { name: "REST", icon: restapiLogo },
          { name: "GraphQL", icon: graphqlLogo },
          { name: "Postman", icon: postmanLogo },
        ],
      },
      {
        name: "Databases",
        items: [
          { name: "MySQL", icon: mysqlLogo },
        ],
      },
    ],
  },

  // {
  //   title: "Backend & Data Management",
  //   items: [
  //     {
  //       name: "Backend Frameworks",
  //       items: [
  //         { name: "FastAPI", icon: fastapiLogo },
  //         { name: "Ballerina", icon: ballerinaLogo },
  //       ],
  //     },
  //     {
  //       name: "API Technologies",
  //       items: [
  //         { name: "REST", icon: restapiLogo },
  //         { name: "GraphQL", icon: graphqlLogo },
  //         { name: "Postman", icon: postmanLogo },
  //       ],
  //     },
  //     {
  //       name: "Databases",
  //       items: [
  //         { name: "MySQL", icon: mysqlLogo },
  //       ],
  //     },
  //   ],
  // },

  {
    title: "Embedded Systems & Robotics",
    items: [
      {
        name: "MCU & Single-Board Computer Platforms",
        items: [
          { name: "Arduino", icon: arduinoLogo },
          { name: "ESP32", icon: esp32Logo },
          { name: "Raspberry Pi", icon: raspberryPiLogo },
        ],
      },
      {
        name: "IoT & Communication Protocols",
        items: [
          { name: "MQTT", icon: mqttLogo },
          { name: "Node-RED", icon: noderedLogo },
        ],
      },
      {
        name: "Robotics & Simulation",
        items: [
          { name: "ROS", icon: rosLogo },
          { name: "Gazebo", icon: gazeboLogo },
        ],
      },
      {
        name: "FPGA & Hardware Platforms",
        items: [
          { name: "Vivado", icon: vivadoLogo },
          { name: "Basys3 FPGA", icon: basys3Logo },
          { name: "VHDL", icon: vhdlLogo },
          { name: "Verilog", icon: verilogLogo },
          { name: "CUDA", icon: cudaLogo },
        ],
      },
    ],
  },

  {
    title: "Data Science & Artificial Intelligence",
    items: [
      {
        name: "Data Analysis & Visualization",
        items: [
          { name: "NumPy", icon: numpyLogo },
          { name: "Pandas", icon: pandasLogo },
          { name: "Matplotlib", icon: matplotlibLogo },
          { name: "Jupyter", icon: jupyterLogo },
          { name: "Google Colab", icon: colabLogo },
        ],
      },
      {
        name: "Machine Learning & Deep Learning",
        items: [
          { name: "scikit-learn", icon: scikitleanLogo },
          { name: "TensorFlow", icon: tensorflowLogo },
          { name: "PyTorch", icon: pytorchLogo },
          { name: "ONNX", icon: onnxLogo },
        ],
      },
      {
        name: "Computer Vision",
        items: [
          { name: "OpenCV", icon: opencvLogo },
          { name: "MediaPipe", icon: mediapipeLogo },
          { name: "YOLO", icon: yoloLogo },
        ],
      },
      {
        name: "AI Engineering & Deployment",
        items: [
          { name: "FastMCP", icon: fastmcpLogo },
        ],
      },
    ],
  },

  {
    title: "DevOps & Cloud Engineering",
    items: [
      {
        name: "Version Control & Collaboration",
        items: [
          { name: "Git", icon: gitLogo },
          { name: "GitHub", icon: githubLogo },
        ],
      },
      {
        name: "Containerization & Automation",
        items: [
          { name: "Docker", icon: dockerLogo },
          { name: "GitHub Actions", icon: githubactionsLogo },
        ],
      },
      {
        name: "Deployment & Hosting",
        items: [
          { name: "GitHub Pages", icon: githubLogo },
        ],
      },
      {
        name: "Operating Systems & Environments",
        items: [
          { name: "Linux", icon: linuxLogo },
        ],
      },
    ],
  },
];


// export const toolboxSections = [
//   {
//     title: "Programming & Scripting Languages",
//     items: [
//       { name: "Python", icon: pythonLogo },
//       { name: "C++", icon: cppLogo },
//       { name: "C", icon: cLogo },
//       { name: "Java", icon: javaLogo },
//       { name: "C#", icon: csharpLogo },
//       { name: "JavaScript", icon: javascriptLogo },
//       { name: "TypeScript", icon: typescriptLogo },
//       { name: "PowerShell", icon: powershellLogo },
//       { name: "Bash", icon: bashLogo },
//     ],
//   },

//   {
//     title: "Data Science & ML",
//     items: [
//       { name: "NumPy", icon: numpyLogo },
//       { name: "Pandas", icon: pandasLogo },
//       { name: "Matplotlib", icon: matplotlibLogo },
//       { name: "scikit-learn", icon: scikitleanLogo },
//       { name: "Jupyter", icon: jupyterLogo },
//       { name: "Google Colab", icon: colabLogo },
//     ],
//   },

//   {
//     title: "Frontend & UI",
//     items: [
//       { name: "HTML5", icon: htmlLogo },
//       { name: "CSS3", icon: cssLogo },
//       { name: "Streamlit", icon: streamlitLogo },
//       { name: "PyQt", icon: pyqtLogo },
//       { name: "React", icon: reactLogo },
//       { name: "Tailwind CSS", icon: tailwindLogo },
//       { name: "Vite", icon: viteLogo },
//       { name: "Redux", icon: reduxLogo },
//     ],
//   },

//   {
//     title: "Embedded Systems & Robotics",
//     items: [
//       { name: "Arduino", icon: arduinoLogo },
//       { name: "Raspberry Pi", icon: raspberryPiLogo },
//       { name: "ESP32", icon: esp32Logo },
//       { name: "PlatformIO", icon: platformioLogo },
//       { name: "ROS", icon: rosLogo },
//       { name: "Gazebo", icon: gazeboLogo },
//       { name: "Node-RED", icon: noderedLogo },
//       { name: "MQTT", icon: mqttLogo },
//     ],
//   },

//   {
//     title: "Hardware Acceleration & FPGA",
//     items: [
//       { name: "Vivado", icon: vivadoLogo },
//       { name: "VHDL", icon: vhdlLogo },
//       { name: "Verilog", icon: verilogLogo },
//       { name: "CUDA", icon: cudaLogo },
//       { name: "Basys3 FPGA", icon: basys3Logo },
//     ],
//   },

//   {
//     title: "DevOps & Cloud",
//     items: [
//       { name: "Git", icon: gitLogo },
//       { name: "GitHub", icon: githubLogo },
//       { name: "Docker", icon: dockerLogo },
//       { name: "GitHub Actions", icon: githubactionsLogo },
//       { name: "GitHub Pages", icon: githubLogo },
//       { name: "Linux", icon: linuxLogo },
//     ],
//   },

//   {
//     title: "Deep Learning & Computer Vision",
//     items: [
//       { name: "OpenCV", icon: opencvLogo },
//       { name: "MediaPipe", icon: mediapipeLogo },
//       { name: "TensorFlow", icon: tensorflowLogo },
//       { name: "PyTorch", icon: pytorchLogo },
//       { name: "ONNX", icon: onnxLogo },
//       { name: "YOLO", icon: yoloLogo },
//     ],
//   },

//   {
//     title: "Backend, API & Database",
//     items: [
//       { name: "FastAPI", icon: fastapiLogo },
//       { name: "Ballerina", icon: ballerinaLogo },
//       { name: "REST", icon: restapiLogo },
//       { name: "GraphQL", icon: graphqlLogo },
//       { name: "MySQL", icon: mysqlLogo },
//       { name: "Postman", icon: postmanLogo },
//     ],
//   },

//   /*
//   {
//     title: "IDEs & Dev. Environments",
//     items: [
//       { name: "Visual Studio Code", icon: vscodeLogo },
//       { name: "Visual Studio", icon: visualStudioLogo },
//       { name: "CMake", icon: cmakeLogo },
//       { name: "DataGrip", icon: datagripLogo },
//       { name: "Ubuntu", icon: ubuntuLogo },
//       { name: "Windows", icon: windowsLogo },
//       { name: "macOS", icon: appleLogo },
//     ],
//   },
//   */

// ]

// export const topSkills = [
//   { name: "Python", icon: pythonLogo },
//   { name: "C++", icon: cppLogo },
//   { name: "Git", icon: gitLogo },
//   { name: "GitHub", icon: githubLogo },
//   { name: "FastAPI", icon: fastapiLogo },
//   { name: "OpenCV", icon: opencvLogo },
//   { name: "MediaPipe", icon: mediapipeLogo },
//   { name: "Arduino", icon: arduinoLogo },
//   { name: "Raspberry Pi", icon: raspberryPiLogo },
//   { name: "ESP32", icon: esp32Logo },
//   { name: "ROS", icon: rosLogo },
//   // { name: "Adobe Photoshop", icon: psLogo },
// ]

const topSkillsSection = toolboxSections.find(
  (section) => section.title === "Top Skills",
)

export const topSkills = topSkillsSection.items.flatMap(
  (subcategory) => subcategory.items,
)