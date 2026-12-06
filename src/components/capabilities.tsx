import { capabilities, tools } from "@/data/portfolio";
import ToolIcon from "./tool-icon";

export default function Capabilities() {
  return (
    <div className="expertise-grid">
      {capabilities.map(({ id, title, description }) => (
        <article className="expertise-card panel" key={id}>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul className="expertise-tools">
            {tools
              .filter((tool) => tool.pillar === id)
              .map((tool) => (
                <li key={tool.id}>
                  <ToolIcon tool={tool} compact />
                  <div>
                    <strong>{tool.name}</strong>
                    <span className="expertise-context">{tool.badge}</span>
                  </div>
                </li>
              ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
