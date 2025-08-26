import * as React from 'react';

interface Props {
   employer: string;
   title: string;
   timeframe: string;
   responsibilities: Array<string>;

}
class ResumeItem extends React.Component<Props> {
    render() {
        return (

            <div className="resume-item">
                <h2 className="employer">{this.props.employer}</h2>
                <div className="metadata">
                    <h3 className="job-title">{this.props.title}</h3>                  
                    <h3 className="timeframe">{this.props.timeframe}</h3>
                </div>
                <ul>
                    {this.props.responsibilities.map(bullet => (
                    <li>- {bullet}</li>
                    ))}
                </ul>
            </div>
    )}
}

export default ResumeItem;