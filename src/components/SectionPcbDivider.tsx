interface SectionPcbDividerProps {
  segmentCode: string;
  busSpec: string;
}

export const SectionPcbDivider = ({ segmentCode, busSpec }: SectionPcbDividerProps) => {
  const sectionNumber = segmentCode.match(/\d+/)?.[0] ?? '';
  const sectionLabels: Record<string, string> = {
    '01': 'FEATURED PROJECTS',
    '02': 'CORE STACK',
    '03': 'PROJECT ARCHIVE',
    '04': 'CONTACT',
  };

  return (
    <div className="pcb-section-divider-bar scroll-reveal" aria-hidden="true">
      <div className="pcb-divider-trace">
        <span className="pcb-via-annular" />
        <span className="pcb-trace-groove" />
        <div className="pcb-divider-label">
          <span className="bus-id-text">[{sectionNumber}]</span>
          <span className="bus-spec-text">{sectionLabels[sectionNumber] ?? busSpec}</span>
        </div>
        <span className="pcb-trace-groove" />
        <span className="pcb-via-annular" />
      </div>
    </div>
  );
};

