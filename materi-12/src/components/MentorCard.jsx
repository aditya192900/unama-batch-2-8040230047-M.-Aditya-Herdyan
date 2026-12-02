function MentorCard({ nama, keahlian, jadwal, className = "", style = {} }) {
  return (
    <article className={`mentor-card ${className}`.trim()} style={style}>
      <span className="mentor-role">Mentor</span>
      <h2 className="mentor-name">{nama}</h2>
      <p className="mentor-skill">Keahlian: {keahlian}</p>
      <p className="mentor-schedule">Jadwal: {jadwal}</p>
    </article>
  );
}

export default MentorCard;