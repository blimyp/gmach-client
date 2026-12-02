import React, { useState, useRef, useContext, useEffect } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import './newOrder.css';
import { createOrder } from '../../services/orderService';
import emailjs from "@emailjs/browser";
import Spinner from '../../components/common/spinner/spinner';
import { AuthContext } from '../../contexts/authContext';
import routes from '../../constants/routes';
import { TextField } from '@mui/material';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { StandsCategories } from "../../constants/standsCategories";
import Title from "../../components/common/title/title";
import Dialog from '@mui/material/Dialog';
import { FaUserLock } from 'react-icons/fa';
import LinkButton from '../../components/common/linkButton/linkButton';
import '../../components/common/title/title.css';
import CustomButton from '../../components/common/button/button';

export default function NewOrder({ asFooter = false }) {
    const navigate = useNavigate();
    const form = useRef();
    const { date } = useParams();
    const [isLoading, setIsLoading] = useState(false);
    const [showLoginDialog, setShowLoginDialog] = useState(false);
    const [formData, setFormData] = useState({
        orderDate: '',
        orderDescription: '',
        orderCategory: '',
    });
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (date) {
            setFormData(prev => ({ ...prev, orderDate: date }));
        }
    }, [date]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(name);
        console.log(value);
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user || !localStorage.getItem('token')) {
            setShowLoginDialog(true);
            return;
        }
        setIsLoading(true);
        try {
            const newOrder = await createOrder({ orderData: formData });
            if (newOrder) {
                setIsLoading(false);
                alert('ההזמנה נשלחה בהצלחה!');
                sendEmail(newOrder.orderId);
                navigate(routes.home);
            }
        } catch (err) {
            console.log(err);
            setIsLoading(false);
            if (err?.status === 401) {
                setShowLoginDialog(true);
            } else {
                alert('אירעה שגיאה בשליחת ההזמנה');
            }
        }
    };

    const sendEmail = (orderId) => {
        const templateParams = {
            orderId: orderId,
            customerMail: user.email,
            customerNasme: user.name,
        };
        emailjs.send("service_s6n8m6q", "template_b4ii71d", templateParams, "a9upb4z0sKTekMhII")
    };

    return (
        <div className={`order-page ${asFooter ? 'as_footer' : ''}`}>
            {!asFooter && <Title text="שליחת פניה" />}
            {asFooter && <>
                <h3 className='new_order_title'>אהבת את הכלים?</h3>
                <p>אפשר להשאיר פרטים ונחזור אליך בהקדם</p>
            </>}

            <form ref={form} className={`order-form ${asFooter ? 'as_footer' : ''}`} onSubmit={handleSubmit}>
                <TextField
                    id="outlined-basic"
                    label="תאריך הזמנה:"
                    variant={asFooter ? "filled" : "outlined"}
                    onChange={handleChange}
                    value={formData.orderDate}
                    name={'orderDate'}
                    required
                    className={`new_order_input ${asFooter ? 'as_footer' : ''}`}
                    type={'date'}
                    onInvalid={(e) => e.target.setCustomValidity("שדה חובה")}
                    onInput={(e) => e.target.setCustomValidity("")}
                />

                <FormControl
                    fullWidth
                    variant={asFooter ? "filled" : "outlined"}
                    className={`new_order_input ${asFooter ? 'as_footer' : ''}`}
                >
                    <InputLabel id="demo-simple-select-label">קטגוריה</InputLabel>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={formData.orderCategory}
                        name={'orderCategory'}
                        label="קטגוריה"
                        onChange={handleChange}
                    >
                        {Object.values(StandsCategories).map(
                            (category) => <MenuItem value={category.value}>{category.text}</MenuItem>
                        )}
                    </Select>
                </FormControl>

                <TextField
                    id="outlined-basic"
                    label="תאור פריטים:"
                    variant={asFooter ? "filled" : "outlined"}
                    onChange={handleChange}
                    value={formData.orderDescription}
                    name={'orderDescription'}
                    required
                    className={`new_order_input ${asFooter ? 'as_footer' : ''}`}
                    onInvalid={(e) => e.target.setCustomValidity("שדה חובה")}
                    onInput={(e) => e.target.setCustomValidity("")}
                />

                <button type="submit" disabled={isLoading}>
                    שליחה
                    {isLoading ? (<Spinner />) : ('')}
                </button>
            </form>

            <Dialog
                open={showLoginDialog}
                onClose={() => setShowLoginDialog(false)}
                dir="rtl"
                PaperProps={{ className: 'login_dialog' }}
            >
                <span className="login_dialog_btn_icon"><FaUserLock /></span>
                <div>
                    <h2 className="login_dialog_title">משתמש לא מחובר</h2>
                    <p className="login_dialog_text">נא לבצע התחברות</p>
                </div>
                <CustomButton
                    type="button"
                    onClick={() => navigate(routes.login)}
                    text="להתחברות"
                />
            </Dialog>
        </div>
    );
}
