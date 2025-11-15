import React from "react";
import "./ProjectModal.css";

const ProjectModal = ({ project, closeModal }) => {
  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{project.name}</h2>

        <div className="modal-images">
          {project.images.map((img, index) => (
            <img key={index} src={img} alt={`capture-${index}`} />
          ))}
        </div>

        <button className="close-btn" onClick={closeModal}>Cerrar</button>
      </div>
    </div>
  );
};

export default ProjectModal;
