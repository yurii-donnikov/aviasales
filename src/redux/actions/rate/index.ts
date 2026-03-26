import * as type from '../../types/';
import { IActions } from '../../../interfaces/';

interface IAction {
  type: string;
  payload?: { [key: string]: number } | unknown;
}

export const fetchRateRequest = (): IActions => ({
  type: type.RATE_FETCH_REQUEST,
});

export const fetchRateSuccess = (data: { [key: string]: number }): IAction => ({
  type: type.RATE_FETCH_SUCCESS,
  payload: data,
});

export const fetchRateError = (data: unknown): IAction => ({
  type: type.RATE_FETCH_ERROR,
  payload: data,
});
