import React from 'react';
import { Button } from 'antd';
import { CurrencyList, bUnitsList } from '../../network/services';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as apiActions from '../pho-api/modules/api';

class ExBut2 extends React.Component {
    constructor(props){
        super(props);
        this.state = {
          clicked: false
        };
        this.onClick = this.onClick.bind(this);
    }

    componentWillMount(){
      const { dispatch } = this.props;

      dispatch.get({
        location: CurrencyList,
        params: {
          onStart: ( initialPayload ) => console.log('onStart result', initialPayload),
          onSuccess: ( result ) => console.log('onSuccess result', result),
          onFailure: ( error ) => console.log('onFailure result', error),
          onFinish: ( hasSucceeded ) => console.log('onFinish result', hasSucceeded)
        }
      });
    }

    onClick(e) {
      const { dispatch } = this.props;
      // let clicked = !this.state.clicked;

      dispatch.get({
        location: bUnitsList, //CurrencyList, bUnitsList
        params: {
          //data: { clicked },
          initialData: {},
          onStart: ( initialPayload ) => console.log('onStart result', initialPayload),
          onSuccess: ( result ) => {
            this.setState(prev => {
          		return {
                data: result.data,
                clicked: (!prev.clicked) ? true : false,
              }
      		  });
            console.log('onSuccess result', result);
          },
          onFailure: ( error ) => console.log('onFailure result', error),
          onFinish: ( hasSucceeded ) => console.log('onFinish result', hasSucceeded)
        }
      });
    }

    render(){
        const { response } = this.props;
        const { data = {} } = response;
        const statusText = (typeof data.status != 'undefined') ? data.status+' '+data.statusText : 'empty';
        const elementsCount = (typeof data.data != 'undefined') ? data.data.list.length : 0;

        return <Button type="primary" onClick={this.onClick}>Test API 2 {statusText} {elementsCount}</Button>
    }
}

const mapStateToProps = (state) => ({
    response: state.apiReducer,
});
const mapDispatchToProps = (dispatch) => ({
    dispatch: bindActionCreators(apiActions, dispatch)
});

export default connect(mapStateToProps,mapDispatchToProps)(ExBut2);
