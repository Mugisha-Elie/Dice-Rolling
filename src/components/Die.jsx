import React, {Component} from 'react'
import '../index.css'
import './Die.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

class Die extends Component{
    render(){
        const { face, rolling } = this.props

        return(
            <div className=''>
                <FontAwesomeIcon icon={['fas', `fa-dice-${face}`]} className={`Die ${rolling && 'Die-shaking'}`}/>
            </div>
        )
    }
}

export default Die