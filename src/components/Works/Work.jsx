import React from "react";
import { ArrowUpRight, MapPin, Briefcase } from "react-feather";

const Work = (props) => {
  return (
    <div className="timeline__item">
      <div className="timeline__marker">
        <span className="timeline__dot"></span>
      </div>
      <div className="timeline__content">
        <div className="timeline__range">
          <span className="date-start">{props.dateStart}</span>
          <span className="separate"></span>
          <span className="date-end">{props.dateEnd}</span>
        </div>
        <a href={props.link} target="_blank" rel="noreferrer" className="timeline__title">
          <span className="timeline__name">
            {props.name}
            {props.tag && <span className="work__tag">{props.tag}</span>}
          </span>
          <ArrowUpRight size={12} />
        </a>
        <div className="timeline__meta">
          <span className="timeline__company">
            <Briefcase size={12} />
            {props.company}
          </span>
          <span className="separate"></span>
          <span className="timeline__place">
            <MapPin size={12} />
            {props.place}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Work;
