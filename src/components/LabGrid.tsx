import TokenPlayground from '@/components/lab/TokenPlayground';
import RssReaderDemo from '@/components/lab/RssReaderDemo';

function ExperimentHeader({ experiment }: { experiment: any }) {
  return (
    <header>
      {experiment?.title && <h3 className="lab-experiment-title">{experiment.title}</h3>}
      {experiment?.homeDescription && <p className="lab-experiment-desc">{experiment.homeDescription}</p>}
    </header>
  );
}

export function LabGrid({ lab }: { lab: any }) {
  return (
    <div className="lab-experiments">
      <div className="lab-experiment">
        <ExperimentHeader experiment={lab?.playground} />
        <TokenPlayground />
      </div>
      <div className="lab-experiment">
        <ExperimentHeader experiment={lab?.rssReader} />
        <RssReaderDemo />
      </div>
    </div>
  );
}
