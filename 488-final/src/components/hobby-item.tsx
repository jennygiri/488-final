import * as React from 'react';

interface Props {
   name: string;
   image: string;
   description: string;
   link: string | null;
}
class HobbyItem extends React.Component<Props> {
    
    render() {
        return (
            // conditionally make clickable if i have a link attached
            //background not working rn - move pics?
            <div className="hobby-item" >
                <img src={this.props.image} alt={this.props.name}></img>
                <div className="hobby-metadata">

                <h4 className="name">{this.props.name}</h4>
                <div className="description">{this.props.description}</div>
                </div>

            </div>
    )}
           

}

export default HobbyItem;