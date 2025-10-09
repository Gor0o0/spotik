import './Track.css';

function Track(props){

    return(
        <div className='track'>
            <div className='track-info'>
                <div>
                <h3 className='track-title'>{props.title}</h3>
                {props.isExplicit ? <p className='Explicing'>[Expl]</p> : null}
                </div>
                <p className='track-artist'>{props.artist} | {props.album}</p>
            </div>
            
            <div className='track-duration'>
                {props.duration}
            </div>
        </div>
    );
}


export default Track;