import * as React from 'react';

interface Props {
   name: string;
   icon: string;
   degree: string;
   graduationYear: string;
   notes: Array<string> | null;
}
class SchoolItem extends React.Component<Props> {
    render() {
        return (
            <div className="school-item">
                <h2 className="name">{this.props.name}</h2>
                <img src={this.props.icon} alt={`${this.props.name} icon`}></img>
                <p>{this.props.degree}</p>
                <p>{this.props.graduationYear}</p>
                { this.props.notes && (
                    <ul>
                    {this.props.notes.map(note => (
                        <li>- {note}</li>
                    ))}
                    </ul>)
                }

            </div>
    )}
           

}

export default SchoolItem;