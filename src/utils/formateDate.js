


function formatDate(input){
    return new Date(input).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' })
}

export default formatDate