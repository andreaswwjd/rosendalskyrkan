import type { ChangeEvent, FormEvent } from 'react';
import { useCallback, useId, useRef, useState } from 'react';

import type { CreateContactMessageInput } from '@/lib/data-provider';
import { useDataProvider } from '@/lib/data-provider';
import { cn } from '@/lib/utils';

type InquiryType = CreateContactMessageInput['inquiry_type'];
type FieldName = 'name' | 'email' | 'phone' | 'place' | 'guests' | 'when' | 'kind' | 'message';
type Values = Record<FieldName, string>;
type Field = { name: FieldName; label: string; type: string; autoComplete: string; required: boolean };

export interface ContactDetailsFormProps {
  subject?: string;
  inquiryType?: InquiryType;
  fields?: 'basic' | 'event';
  className?: string;
}

const BASIC: Field[] = [
  { name: 'name', label: 'Ditt namn', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Din e-postadress', type: 'email', autoComplete: 'email', required: true },
  { name: 'message', label: 'Ditt meddelande', type: 'textarea', autoComplete: 'off', required: true }
];

const EVENT: Field[] = [
  { name: 'name', label: 'Ditt namn', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Din e-postadress', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Telefonnummer', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'place', label: 'Var äger evenemanget rum?', type: 'text', autoComplete: 'off', required: true },
  { name: 'guests', label: 'Ungefär hur många gäster?', type: 'number', autoComplete: 'off', required: true },
  { name: 'when', label: 'Datum och tid', type: 'text', autoComplete: 'off', required: true },
  { name: 'kind', label: 'Vilken typ av evenemang?', type: 'text', autoComplete: 'off', required: false },
  { name: 'message', label: 'Övrig information', type: 'textarea', autoComplete: 'off', required: false }
];

const EMPTY: Values = { name: '', email: '', phone: '', place: '', guests: '', when: '', kind: '', message: '' };

const MISSING: Record<FieldName, string> = {
  name: 'Ange ditt namn.',
  email: 'Ange din e-postadress.',
  phone: 'Ange ett telefonnummer.',
  place: 'Ange var evenemanget äger rum.',
  guests: 'Ange ungefär hur många gäster som kommer.',
  when: 'Ange datum och tid.',
  kind: 'Ange vilken typ av evenemang det gäller.',
  message: 'Skriv ett meddelande.'
};

function eventMessage( values: Values ): string {
  const lines = [
    `Plats: ${ values.place.trim() }`,
    `Gäster: ${ values.guests.trim() }`,
    `Datum och tid: ${ values.when.trim() }`,
    values.kind.trim() && `Typ av evenemang: ${ values.kind.trim() }`,
    values.phone.trim() && `Telefon: ${ values.phone.trim() }`
  ].filter( Boolean );
  return values.message.trim() ? `${ lines.join( '\n' ) }\n\n${ values.message.trim() }` : lines.join( '\n' );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorsOf( fields: Field[], values: Values ): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  for ( const field of fields ) {
    if ( field.required && !values[field.name].trim() ) {
      errors[field.name] = MISSING[field.name];
    }
  }
  if ( !errors.email && ( !EMAIL.test( values.email.trim() ) || values.email.trim().length > 320 ) ) {
    errors.email = 'Ange en giltig e-postadress.';
  }
  if ( !errors.name && values.name.trim().length > 200 ) {
    errors.name = 'Namnet får vara högst 200 tecken långt.';
  }
  if ( !errors.message && values.message.trim().length > 8000 ) {
    errors.message = 'Meddelandet får vara högst 8 000 tecken långt.';
  }
  return errors;
}

const lineClass = 'block w-full border-0 border-b bg-transparent p-0 pb-1 text-inherit outline-none [border-bottom-color:color-mix(in_srgb,currentColor_30%,transparent)] focus:[border-bottom-color:currentColor]';
const labelClass = cn(
  'pointer-events-none absolute left-0 top-0 text-small opacity-50 transition-all duration-200 motion-reduce:transition-none',
  'peer-placeholder-shown:top-6 peer-placeholder-shown:text-[length:inherit] peer-focus:top-0 peer-focus:text-small'
);

export function ContactDetailsForm( { subject = 'General', inquiryType = 'General Question', fields = 'basic', className = '' }: ContactDetailsFormProps ) {
  const list = fields === 'event' ? EVENT : BASIC;
  const id = useId();
  const data = useDataProvider();
  const { mutate, isPending } = data.useCreateContactMessage();
  const send = mutate as ( input: CreateContactMessageInput, options?: { onSuccess?: () => void } ) => void;
  const [ values, setValues ] = useState<Values>( EMPTY );
  const [ errors, setErrors ] = useState<Partial<Record<FieldName, string>>>( {} );
  const [ sent, setSent ] = useState( false );
  const refs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>( {} );

  const onChange = useCallback( ( event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) => {
    const { name, value } = event.currentTarget;
    setValues( before => ( { ...before, [ name ]: value } ) );
  }, [] );

  const onSent = useCallback( () => {
    setSent( true );
  }, [] );

  const onSubmit = useCallback( ( event: FormEvent<HTMLFormElement> ) => {
    event.preventDefault();
    const found = errorsOf( list, values );
    setErrors( found );
    const first = list.find( field => found[field.name] );
    if ( first ) {
      refs.current[first.name]?.focus();
      return;
    }
    const message = fields === 'event' ? eventMessage( values ) : values.message.trim();
    send( { name: values.name.trim(), email: values.email.trim(), subject, inquiry_type: inquiryType, message }, { onSuccess: onSent } );
  }, [ fields, inquiryType, list, onSent, send, subject, values ] );

  if ( sent ) {
    return <p className={ cn( 'm-0', className ) } role="status">Tack! Ditt meddelande har skickats.</p>;
  }

  return (
    <form noValidate onSubmit={ onSubmit } className={ cn( 'flex w-full flex-col gap-[33px] lg:w-[calc(var(--col)*3_+_3.375rem)]', className ) }>
      { list.map( field => {
        const fieldId = `${ id }-${ field.name }`;
        const error = errors[field.name];
        const shared = {
          id: fieldId,
          name: field.name,
          value: values[field.name],
          onChange,
          placeholder: ' ',
          autoComplete: field.autoComplete,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `${ fieldId }-error` : undefined
        };
        return (
          <div key={ field.name } className="relative pt-6">
            { field.type === 'textarea' ?
              <textarea { ...shared } ref={ el => { refs.current[field.name] = el; } } className={ cn( 'peer h-[104px] resize-none', lineClass ) } /> :
              <input { ...shared } ref={ el => { refs.current[field.name] = el; } } type={ field.type } className={ cn( 'peer', lineClass ) } /> }
            <label htmlFor={ fieldId } className={ labelClass }>{ field.label }{ field.required ? ' *' : '' }</label>
            { error && <p id={ `${ fieldId }-error` } className="m-0 mt-2 text-small">{ error }</p> }
          </div>
        );
      } ) }
      <div className="mt-[7px]">
        <button type="submit" disabled={ isPending } className="m-0 cursor-pointer border-0 border-b border-current bg-transparent p-0 text-inherit disabled:opacity-50">
          { isPending ? 'Skickar…' : 'Skicka' }
        </button>
      </div>
    </form>
  );
}
