import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

type faqsObject = {
  id: number;
  question: string;
  answer: string;
};

const faqsArray: faqsObject[] = [
  {
    id: 1,
    question: "What services do you offer?",
    answer:
      "I provide a range of services, including UI Designing, Web Development(Backend and Frontend), Technical consulting tailored to meet your project needs.",
  },
  {
    id: 2,
    question: "What is your technical process?",
    answer:
      "My technical process involves understanding client goals, conducting analysis, creating wireframes and prototypes, and iterating based on feedback to ensure the final product meets user needs with Agile practices.",
  },
  {
    id: 3,
    question: "How do you handle project timelines?",
    answer:
      "I work closely with clients to establish clear timelines and milestones with Agile practices, daily and weekly updates, ensuring that projects stay on track and get delivered on time and within budget.",
  },
  {
    id: 4,
    question: "Can you work with existing teams?",
    answer:
      "Absolutely! I can collaborate seamlessly with existing teams, integrating into your workflow to enhance design and development efforts.",
  },
  {
    id: 5,
    question: "What tools do you use?",
    answer:
      "I utilize various tools for design and development including Figma, Zeplin, InVision, HTML, CSS, React, JavaScript, TypeScript for frontend development and Node.js, SQLite, Hono.js, Express for Restful API's, etc for backend development. I use other necessary supporting tools (i.e. Git, DBMS, AWS, Postman, VSCode, ChatGPT, GitHub Copilot, etc) for debugging and developing the features with continuous integration and delivery pipelines, ensuring high-quality outcomes for the projects.",
  },
];

type itemProps = {
  itemDetails: faqsObject;
  currentActiveTab: number | null;
  onToggleTab: Function;
};

const FaqItem = (props: itemProps) => {
  const { itemDetails, currentActiveTab, onToggleTab } = props;

  const onClickTab = () => {
    onToggleTab(itemDetails.id);
  };
  const isActive = itemDetails.id === currentActiveTab;
  return (
    <li
      onClick={onClickTab}
      className={`list-item list-none bg-[#2a2a2a] p-3 m-3 rounded-lg select-none cursor-pointer overflow-hidden transition-all duration-300 ease-in-out ${
        isActive ? "max-h-96 opacity-100" : "max-h-16 opacity-80"
      }`}
    >
      <div className="mb-2 flex justify-between">
        <h1 className="font-bold text-[16px]">{itemDetails.question}</h1>
        {isActive ? <ChevronUp /> : <ChevronDown />}
      </div>
      {isActive && (
        <div className="">
          <p className="text-[#a6a6a6] text-[14px] font-medium height leading-5 ">
            {itemDetails.answer}
          </p>
        </div>
      )}
    </li>
  );
};

const Faq = () => {
  const [activeTab, setActiveTab] = useState<number | null>(null);

  const onToggleTab = (id: number) => {
    if (id === activeTab) {
      setActiveTab(null);
    } else {
      setActiveTab(id);
    }
  };
  return (
    <div className="mt-10 max-w-[90%] ml-auto mr-auto">
      <h1 className="text-center font-bold text-4xl mb-6">
        Frequently Asked <span className="text-red-600">Questions</span>
      </h1>
      <ul className="list-none p-0 ">
        {faqsArray.map((eachItem) => (
          <FaqItem
            key={eachItem.id}
            itemDetails={eachItem}
            currentActiveTab={activeTab}
            onToggleTab={onToggleTab}
          />
        ))}
      </ul>
    </div>
  );
};

export default Faq;
