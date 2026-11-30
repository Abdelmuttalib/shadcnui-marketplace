import { useDesignSystem } from "../../../components/design-system-provider"
import { DisplayForm } from "./display-form"

export default function SettingsDisplayPage() {
  const { Separator } = useDesignSystem()
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Display</h3>
        <p className="text-sm text-muted-foreground">
          Turn items on or off to control what&apos;s displayed in the app.
        </p>
      </div>
      <Separator />
      <DisplayForm />
    </div>
  )
}
