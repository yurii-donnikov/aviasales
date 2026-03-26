import createSagaMiddleware from 'redux-saga';
import { createStore, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import { rootReduces } from './reducers';
import { rootSaga } from './saga';

const sagaMiddleware = createSagaMiddleware();

export const store = createStore(rootReduces, composeWithDevTools(applyMiddleware(sagaMiddleware)));

sagaMiddleware.run(rootSaga);
