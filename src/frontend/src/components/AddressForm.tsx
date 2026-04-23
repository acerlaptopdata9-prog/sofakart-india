import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type Address, INDIAN_STATES } from "@/types";
import { useForm } from "react-hook-form";

type AddressFormData = Omit<Address, "id" | "isDefault">;

interface AddressFormProps {
  defaultValues?: Partial<AddressFormData>;
  onSubmit: (data: AddressFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  submitLabel?: string;
}

export default function AddressForm({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  submitLabel = "Save Address",
}: AddressFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddressFormData>({
    defaultValues: defaultValues ?? {},
  });

  const selectedState = watch("state");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
      data-ocid="address_form"
    >
      {/* Full Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="fullName" className="font-body text-sm">
            Full Name *
          </Label>
          <Input
            id="fullName"
            placeholder="Priya Sharma"
            {...register("fullName", { required: "Full name is required" })}
            className={errors.fullName ? "border-destructive" : ""}
            data-ocid="address_form.fullname_input"
          />
          {errors.fullName && (
            <p
              className="text-xs text-destructive font-body"
              data-ocid="address_form.fullname_error"
            >
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone" className="font-body text-sm">
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="9876543210"
            maxLength={10}
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: "Enter a valid 10-digit Indian mobile number",
              },
            })}
            className={errors.phone ? "border-destructive" : ""}
            data-ocid="address_form.phone_input"
          />
          {errors.phone && (
            <p
              className="text-xs text-destructive font-body"
              data-ocid="address_form.phone_error"
            >
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Address Line 1 */}
      <div className="space-y-1.5">
        <Label htmlFor="line1" className="font-body text-sm">
          Address Line 1 *
        </Label>
        <Input
          id="line1"
          placeholder="Flat no., Building name, Street"
          {...register("line1", { required: "Address is required" })}
          className={errors.line1 ? "border-destructive" : ""}
          data-ocid="address_form.line1_input"
        />
        {errors.line1 && (
          <p
            className="text-xs text-destructive font-body"
            data-ocid="address_form.line1_error"
          >
            {errors.line1.message}
          </p>
        )}
      </div>

      {/* Address Line 2 */}
      <div className="space-y-1.5">
        <Label htmlFor="line2" className="font-body text-sm">
          Address Line 2 (Optional)
        </Label>
        <Input
          id="line2"
          placeholder="Area, Colony, Landmark"
          {...register("line2")}
          data-ocid="address_form.line2_input"
        />
      </div>

      {/* City + Pincode */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="city" className="font-body text-sm">
            City *
          </Label>
          <Input
            id="city"
            placeholder="Mumbai"
            {...register("city", { required: "City is required" })}
            className={errors.city ? "border-destructive" : ""}
            data-ocid="address_form.city_input"
          />
          {errors.city && (
            <p
              className="text-xs text-destructive font-body"
              data-ocid="address_form.city_error"
            >
              {errors.city.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="pincode" className="font-body text-sm">
            Pincode *
          </Label>
          <Input
            id="pincode"
            placeholder="560001"
            maxLength={6}
            {...register("pincode", {
              required: "Pincode is required",
              pattern: {
                value: /^[1-9]\d{5}$/,
                message: "Enter a valid 6-digit pincode",
              },
            })}
            className={errors.pincode ? "border-destructive" : ""}
            data-ocid="address_form.pincode_input"
          />
          {errors.pincode && (
            <p
              className="text-xs text-destructive font-body"
              data-ocid="address_form.pincode_error"
            >
              {errors.pincode.message}
            </p>
          )}
        </div>
      </div>

      {/* State */}
      <div className="space-y-1.5">
        <Label className="font-body text-sm">State / Union Territory *</Label>
        <Select
          value={selectedState}
          onValueChange={(val) =>
            setValue("state", val, { shouldValidate: true })
          }
        >
          <SelectTrigger
            className={errors.state ? "border-destructive" : ""}
            data-ocid="address_form.state_select"
          >
            <SelectValue placeholder="Select your state" />
          </SelectTrigger>
          <SelectContent className="max-h-60">
            {INDIAN_STATES.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <input
          type="hidden"
          {...register("state", { required: "State is required" })}
        />
        {errors.state && (
          <p
            className="text-xs text-destructive font-body"
            data-ocid="address_form.state_error"
          >
            {errors.state.message}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="flex-1 sm:flex-none"
          data-ocid="address_form.submit_button"
        >
          {isLoading ? "Saving..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            data-ocid="address_form.cancel_button"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
