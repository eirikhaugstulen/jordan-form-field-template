import React, { useState } from "react"
import i18n from '@dhis2/d2-i18n'
import {
    Label,
    Input,
    Button,
} from '@dhis2/ui'
import classes from '../Plugin.module.css';
import { IFormFieldPluginProps } from "../types";
import { useMutation } from "@tanstack/react-query";
import { useAlert, useDataEngine } from "@dhis2/app-runtime";

type RouteResponse = {
    route: {
        message: string,
        data: {
            firstName: string,
            lastName: string,
            birthDate: string
        }
    }
}

export const PluginContent = ({ setFieldValue }: IFormFieldPluginProps) => {
    const [patientId, setPatientId] = useState('')
    const dataEngine = useDataEngine();
    const { show: showError } = useAlert(
        i18n.t('There was an error fetching the patient data'),
        { critical: true }
    );

    const { mutate, isPending } = useMutation({
        mutationFn: async () => dataEngine.query({
            route: {
                resource: 'routes/civil-registry/run',
                id: patientId,
            }
        }),
        onSuccess: ({ route }: RouteResponse) => {
            const { firstName, lastName, birthDate } = route.data;
            
            setFieldValue({
                fieldId: 'firstName',
                value: firstName,
            });

            setFieldValue({
                fieldId: 'lastName',
                value: lastName,
            });

            setFieldValue({
                fieldId: 'dob',
                value: birthDate,
            });
        },
        onError: (error) => {
            console.error(error)
            showError();
        }
    })

    return (
        <div className={classes.fieldContainer}>
            <div className={classes.labelContainer}>
                <Label className={classes.label}>
                    Patient ID
                </Label>
            </div>
            <div className={classes.inputContainer}>
                <Input
                    value={patientId}
                    className={classes.input}
                    onChange={(e) => setPatientId(e.value)}
                />
                <Button
                    primary
                    onClick={() => mutate()}
                    loading={isPending}
                >
                    Search
                </Button>
            </div>
        </div>
    )
}