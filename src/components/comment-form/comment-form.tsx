import React, {FormEvent, useState} from 'react';
import {CommentFormType} from '../../types/comment-form-type.ts';

type formProps = {
  onReviewSend: (comment: CommentFormType) => void;
};

export function CommentForm(props: formProps): JSX.Element {
  const {onReviewSend} = props;

  const [formData, setFormData] = useState<CommentFormType>({
    stars: null,
    comment: '',
  });
  return (
    <form className="reviews__form form" action="#" method="post"
      onSubmit={(evt: FormEvent<HTMLFormElement>) => {
        evt.preventDefault();
        onReviewSend(formData);
      }}
    >
      <label className="reviews__label form__label" htmlFor="review">Your review</label>
      <div className="reviews__rating-form form__rating">
        {[5, 4, 3, 2, 1].map((value) => {
          const titles: Record<number, string> = {
            5: 'perfect',
            4: 'good',
            3: 'not bad',
            2: 'badly',
            1: 'terribly',
          };
          const inputId = value === 1 ? '1-star' : `${value}-stars`;
          return (
            <React.Fragment key={value}>
              <input
                className="form__rating-input visually-hidden"
                name="rating"
                value={value}
                id={inputId}
                type="radio"
                onChange={() => setFormData({...formData, stars: value})}
              />
              <label
                htmlFor={inputId}
                className="reviews__rating-label form__rating-label"
                title={titles[value]}
              >
                <svg className="form__star-image" width="37" height="33">
                  <use xlinkHref="#icon-star"/>
                </svg>
              </label>
            </React.Fragment>
          );
        })}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={formData.comment}
        onChange={(evt) => setFormData({...formData, comment: evt.target.value})}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay with at least{' '}
          <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button className="reviews__submit form__submit button" type="submit">
          Submit
        </button>
      </div>
    </form>
  );
}
